import { useState } from "react";

const useApi = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const callApi = async (apiFunction: any) => {
        setLoading(true);
        setError(null);

        try {
            const response = await apiFunction();
            return response;
        } catch (err: any) {
            setError(err.message || "Something went wrong");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { loading, error, callApi };
};

export default useApi;