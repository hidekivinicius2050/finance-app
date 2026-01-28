import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [transactions, setTransactions] = useState([]);
    const [loans, setLoans] = useState([]);
    const [categories, setCategories] = useState([]);
    const [tags, setTags] = useState([]);
    const [loading, setLoading] = useState(true);

    // Initial Fetch
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [
                    { data: transData },
                    { data: loansData },
                    { data: catsData },
                    { data: tagsData }
                ] = await Promise.all([
                    supabase.from('transactions').select('*').order('date', { ascending: false }),
                    supabase.from('loans').select('*, loan_payments(*)'),
                    supabase.from('categories').select('*'),
                    supabase.from('tags').select('*')
                ]);

                // Map transaction tags (simple implementation)
                const { data: transTags } = await supabase.from('transaction_tags').select('*');

                const transactionsWithTags = transData?.map(t => ({
                    ...t,
                    amount: parseFloat(t.amount),
                    tags: transTags?.filter(tt => tt.transaction_id === t.id).map(tt => tt.tag_name) || []
                })) || [];

                setTransactions(transactionsWithTags);
                setLoans(loansData?.map(l => ({
                    ...l,
                    principal: parseFloat(l.principal_amount),
                    currentAmount: parseFloat(l.principal_amount) - (l.loan_payments?.reduce((sum, p) => sum + parseFloat(p.amount), 0) || 0),
                    payments: l.loan_payments?.map(p => ({ ...p, value: parseFloat(p.amount), date: p.payment_date })) || []
                })) || []);
                setCategories(catsData?.map(c => c.name) || ['Alimentação', 'Transporte', 'Lazer', 'Casa', 'Trabalho', 'Saúde', 'Outros']);
                setTags(tagsData?.map(t => t.name) || ['Essencial', 'Desejo', 'Investimento']);
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const addTransaction = async (newTransaction) => {
        try {
            const { data, error } = await supabase
                .from('transactions')
                .insert([{
                    title: newTransaction.title,
                    amount: parseFloat(newTransaction.amount),
                    date: newTransaction.date,
                    type: newTransaction.type,
                    category: newTransaction.category,
                    notes: newTransaction.notes
                }])
                .select();

            if (error) throw error;

            const created = data[0];

            // Add tags if any
            if (newTransaction.tags?.length > 0) {
                const tagInserts = newTransaction.tags.map(tagName => ({
                    transaction_id: created.id,
                    tag_name: tagName
                }));
                await supabase.from('transaction_tags').insert(tagInserts);
            }

            setTransactions(prev => [{ ...created, amount: parseFloat(created.amount), tags: newTransaction.tags || [] }, ...prev]);
        } catch (error) {
            console.error('Error adding transaction:', error);
        }
    };

    const addLoan = async (newLoan) => {
        try {
            const { data, error } = await supabase
                .from('loans')
                .insert([{
                    type: newLoan.type,
                    person_name: newLoan.name,
                    principal_amount: parseFloat(newLoan.amount),
                    interest_rate: parseFloat(newLoan.interestRate || 0),
                    interest_type: newLoan.interestModel,
                    interest_period: newLoan.interestPeriod,
                    due_date: newLoan.dueDate,
                    status: 'active'
                }])
                .select();

            if (error) throw error;

            const created = data[0];
            setLoans(prev => [{
                ...created,
                id: created.id,
                name: created.person_name,
                principal: parseFloat(created.principal_amount),
                currentAmount: parseFloat(created.principal_amount),
                interestRate: parseFloat(created.interest_rate),
                interestModel: created.interest_type,
                interestPeriod: created.interest_period,
                dueDate: created.due_date,
                status: created.status,
                payments: []
            }, ...prev]);
        } catch (error) {
            console.error('Error adding loan:', error);
        }
    };

    const payLoan = async (loanId, paymentType, value) => {
        try {
            const { data: paymentData, error: payError } = await supabase
                .from('loan_payments')
                .insert([{
                    loan_id: loanId,
                    amount: parseFloat(value),
                    payment_type: paymentType,
                    payment_date: new Date().toISOString()
                }])
                .select();

            if (payError) throw payError;

            // Find loan to check status
            const loan = loans.find(l => l.id === loanId);
            const newCurrent = loan.currentAmount - value;
            const newStatus = newCurrent <= 0 ? 'paid' : loan.status;

            if (newStatus !== loan.status) {
                await supabase.from('loans').update({ status: newStatus }).eq('id', loanId);
            }

            // Create corresponding transaction
            let transactionTitle = loan.type === 'lent'
                ? (paymentType === 'total' ? `Recebimento Total (${loan.name})` : `Recebimento Parcial (${loan.name})`)
                : (paymentType === 'total' ? `Pagamento Total (${loan.name})` : `Pagamento Parcial (${loan.name})`);

            await addTransaction({
                title: transactionTitle,
                amount: loan.type === 'lent' ? value : -value,
                date: new Date().toISOString(),
                type: loan.type === 'lent' ? 'income' : 'expense',
                category: 'Empréstimos'
            });

            setLoans(prev => prev.map(l => {
                if (l.id !== loanId) return l;
                return {
                    ...l,
                    currentAmount: Math.max(0, l.currentAmount - value),
                    status: newStatus,
                    payments: [...l.payments, { id: paymentData[0].id, date: paymentData[0].payment_date, value: parseFloat(paymentData[0].amount), type: paymentType }]
                };
            }));
        } catch (error) {
            console.error('Error paying loan:', error);
        }
    };

    const updateLoan = async (id, updatedFields) => {
        try {
            const dbFields = {
                person_name: updatedFields.name,
                principal_amount: updatedFields.principal,
                due_date: updatedFields.dueDate,
                status: updatedFields.status
            };
            // Remove undefined
            Object.keys(dbFields).forEach(key => dbFields[key] === undefined && delete dbFields[key]);

            const { error } = await supabase.from('loans').update(dbFields).eq('id', id);
            if (error) throw error;

            setLoans(prev => prev.map(loan => {
                if (loan.id === id) return { ...loan, ...updatedFields };
                return loan;
            }));
        } catch (error) {
            console.error('Error updating loan:', error);
        }
    };

    const updateTransaction = async (id, updatedFields) => {
        try {
            const { error } = await supabase
                .from('transactions')
                .update({
                    title: updatedFields.title,
                    amount: parseFloat(updatedFields.amount),
                    date: updatedFields.date,
                    type: updatedFields.type,
                    category: updatedFields.category,
                    notes: updatedFields.notes
                })
                .eq('id', id);

            if (error) throw error;

            // Tags update (simple: delete and re-insert)
            if (updatedFields.tags) {
                await supabase.from('transaction_tags').delete().eq('transaction_id', id);
                if (updatedFields.tags.length > 0) {
                    const tagInserts = updatedFields.tags.map(tagName => ({
                        transaction_id: id,
                        tag_name: tagName
                    }));
                    await supabase.from('transaction_tags').insert(tagInserts);
                }
            }

            setTransactions(prev => prev.map(t => {
                if (t.id === id) return { ...t, ...updatedFields, amount: parseFloat(updatedFields.amount || t.amount) };
                return t;
            }));
        } catch (error) {
            console.error('Error updating transaction:', error);
        }
    };

    const deleteTransaction = async (id) => {
        try {
            const { error } = await supabase.from('transactions').delete().eq('id', id);
            if (error) throw error;
            setTransactions(prev => prev.filter(t => t.id !== id));
        } catch (error) {
            console.error('Error deleting transaction:', error);
        }
    };

    const addCategory = async (name) => {
        try {
            const { error } = await supabase.from('categories').insert([{ name }]);
            if (error) throw error;
            setCategories(prev => [...prev, name]);
        } catch (error) {
            console.error('Error adding category:', error);
        }
    };

    const deleteCategory = async (name) => {
        try {
            const { error } = await supabase.from('categories').delete().eq('name', name);
            if (error) throw error;
            setCategories(prev => prev.filter(c => c !== name));
        } catch (error) {
            console.error('Error deleting category:', error);
        }
    };

    const addTag = async (name) => {
        try {
            const { error } = await supabase.from('tags').insert([{ name }]);
            if (error) throw error;
            setTags(prev => [...prev, name]);
        } catch (error) {
            console.error('Error adding tag:', error);
        }
    };

    const deleteTag = async (name) => {
        try {
            const { error } = await supabase.from('tags').delete().eq('name', name);
            if (error) throw error;
            setTags(prev => prev.filter(t => t !== name));
        } catch (error) {
            console.error('Error deleting tag:', error);
        }
    };

    const logout = () => {
        // Clear all (if we had auth we would sign out)
        setTransactions([]);
        setLoans([]);
        window.location.href = '/';
    };

    return (
        <DataContext.Provider value={{
            transactions,
            loans,
            categories,
            tags,
            loading,
            addTransaction,
            updateTransaction,
            deleteTransaction,
            addLoan,
            payLoan,
            updateLoan,
            addCategory,
            deleteCategory,
            addTag,
            deleteTag,
            logout
        }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => useContext(DataContext);
