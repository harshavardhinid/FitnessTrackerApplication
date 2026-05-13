
import { format } from 'date-fns';
import { DATE_FORMAT } from './constant';

export const formatDate = (dateString) => {  
    if (!dateString) return "";  
    return format(new Date(dateString), DATE_FORMAT);
};