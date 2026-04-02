import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

const WhatsAppContext = createContext();

export function WhatsAppProvider({ children }) {
    const [phoneNumber, setPhoneNumber] = useState('13674008234');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadPhoneNumber = async () => {
            try {
                // Try to fetch from Supabase first
                const { data, error } = await supabase
                    .from('app_config')
                    .select('whatsapp_number')
                    .single();

                if (!error && data?.whatsapp_number) {
                    setPhoneNumber(data.whatsapp_number);
                    // Also save to localStorage as backup
                    localStorage.setItem('whatsappNumber', data.whatsapp_number);
                } else {
                    // Fall back to localStorage
                    const stored = localStorage.getItem('whatsappNumber');
                    if (stored) {
                        setPhoneNumber(stored);
                    }
                }
            } catch (error) {
                console.warn('Supabase unavailable, using localStorage:', error);
                // Fall back to localStorage
                const stored = localStorage.getItem('whatsappNumber');
                if (stored) {
                    setPhoneNumber(stored);
                }
            } finally {
                setIsLoading(false);
            }
        };

        loadPhoneNumber();
    }, []);

    const updatePhoneNumber = async (newNumber) => {
        setPhoneNumber(newNumber);
        localStorage.setItem('whatsappNumber', newNumber);

        try {
            // Try to save to Supabase
            const { error } = await supabase
                .from('app_config')
                .upsert({ id: 1, whatsapp_number: newNumber });

            if (error) {
                console.warn('Failed to save to Supabase:', error);
            }
        } catch (error) {
            console.warn('Supabase unavailable, saved to localStorage only:', error);
        }
    };

    return (
        <WhatsAppContext.Provider value={{ phoneNumber, updatePhoneNumber, isLoading }}>
            {children}
        </WhatsAppContext.Provider>
    );
}

export function useWhatsApp() {
    return useContext(WhatsAppContext);
}