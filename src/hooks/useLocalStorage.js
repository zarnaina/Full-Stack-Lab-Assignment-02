// Name: YOUR NAME | Registration No: YOUR REGISTRATION NUMBER
import { useCallback, useState } from "react";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const saveValue = useCallback((newValue) => {
    setValue((oldValue) => {
      const valueToSave =
        typeof newValue === "function" ? newValue(oldValue) : newValue;
      localStorage.setItem(key, JSON.stringify(valueToSave));
      return valueToSave;
    });
  }, [key]);

  return [value, saveValue];
}