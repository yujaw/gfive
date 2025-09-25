import useLocalStorage from "./useLocalStorage";
import { useRef } from "react";

const useInput = (key, initValue) => {
    const initRef = useRef(initValue); // stable ref
    const [value, setValue] = useLocalStorage(key, initRef.current);

    const reset = () => setValue('');

    const attributeObj = {
        value,
        onChange: (e) => setValue(e.target.value)
    }

    return [value, reset, attributeObj];
};

export default useInput;