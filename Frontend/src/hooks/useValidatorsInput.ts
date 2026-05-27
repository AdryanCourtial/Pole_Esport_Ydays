const useValidatorsInput = () => {

    const validateEmail = (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validateLength = (value: string, minLength: number, maxLength: number): boolean => {
        return value.length >= minLength && value.length <= maxLength;
    };

  return {
    validateEmail,
    validateLength
  }
}

export default useValidatorsInput