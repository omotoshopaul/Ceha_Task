import { useEffect, useState } from 'react';
import { readStorageValue, writeStorageValue } from '../utils/storage';

export function useLocalStorage(key, defaultValue, validator) {
  const [value, setValue] = useState(() =>
    readStorageValue(key, defaultValue, validator)
  );

  useEffect(() => {
    writeStorageValue(key, value);
  }, [key, value]);

  return [value, setValue];
}
