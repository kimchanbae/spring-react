export const fmt = (iso, format = "YYYY-MM-DD HH:mm:ss") => {
    if(!iso) return '';

    const date = new Date(iso);

    const values = {
        YYYY: date.getFullYear(),
        MM: String(date.getMonth() + 1).padStart(2, '0'),
        DD: String(date.getDate()).padStart(2, '0'),
        HH: String(date.getHours()).padStart(2, '0'),
        mm: String(date.getMinutes()).padStart(2, '0'),
        ss: String(date.getSeconds()).padStart(2, '0')
    }

    return format.replace(/YYYY|MM|DD|HH|mm|ss/g, key => values[key]);
};