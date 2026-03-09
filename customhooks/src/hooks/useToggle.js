import { useState, useCallback } from 'react';

/**
 * Custom hook to manage a boolean toggle state.
 * @param {boolean} initialState - The initial state of the toggle. Defaults to false.
 * @returns {Array} A tuple containing the current state and a function to toggle it.
 */
export function useToggle(initialState = false) {
  const [state, setState] = useState(initialState);

  const toggle = useCallback(() => {
    setState((prevState) => !prevState);
  }, []);

  return [state, toggle];
}
