import { useState, useEffect } from 'react';
import { getLcaData } from '../api/mockApi';

const useLcaData = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const result = await getLcaData();
            setData(result);
            setLoading(false);
        };
        fetchData();
    }, []);

    const uniqueValues = (key) => {
        if (!data.length) return [];
        return [...new Set(data.map(item => item[key]))].map(val => ({ label: val, value: val }));
    };

    const getFilteredData = (filters) => {
        if (!data.length) return [];
        let result = data;
        for (const key in filters) {
            if (filters[key]) {
                result = result.filter(item => item[key] === filters[key]);
            }
        }
        return result;
    };

    return { data, loading, uniqueValues, getFilteredData };
};

export default useLcaData;
