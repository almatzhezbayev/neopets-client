// authUtils.ts

/**
 * Retrieves the user ID from local storage.
 * 
 * @returns {string | null} The user ID if found, otherwise null.
 */
export const getUserId = (): string | null => {
    const userId = localStorage.getItem('userId');
    return userId ? userId : null; 
  };

  export const  getToken = async () => {
    return new Promise<string>((resolve) => {
      chrome.storage.local.get(['token'], (result) => resolve(result.token));
    });
  };
  
  /**
   * Saves the user ID to local storage.
   * 
   * @param {string} userId - The user ID to save.
   */
  export const saveUserId = (userId: string): void => {
    localStorage.setItem('userId', userId);
  };
  
  /**
   * Removes the user ID from local storage.
   */
  export const removeUserId = (): void => {
    localStorage.removeItem('userId');
  };