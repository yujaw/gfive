import { useState, useEffect } from "react";

const useLocalStorage = (key, initValue) => {
    const [value, setValue] = useState(() => {
        try {
            const storedValue = localStorage.getItem(key);
            return storedValue !== null ? JSON.parse(storedValue) : initValue;
        } catch (err) {
            console.error("Failed to read from localStorage:", err);
            return initValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (err) {
            console.error("Failed to write to localStorage:", err);
        }
    }, [key, value]);

    return [value, setValue];
};

export default useLocalStorage;