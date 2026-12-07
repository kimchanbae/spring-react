export const getTimeAgo = (createdAt) => {
    const now = new Date();
    const createDate = new Date(createdAt);

    const diff = now.getTime() - createDate.getTime();

    const seconds = Math.floor(diff/1000);
    const minutes = Math.floor(seconds/60);
    const hours = Math.floor(minutes/60);
    const days = Math.floor(hours/24);

    if(seconds < 0 || seconds < 60) {
        return "방금전";
    }

    if(minutes < 60) {
        return `${minutes}분전`;
    }

    if(hours < 24) {
        return `${hours}시간전`;
    }

    if(days < 30) {
        return `${days}일전`
    }

    if(days < 365) {
        return `${Math.floor(days / 30)}개월전`
    }

    return `${Math.floor(days / 365)}년전`

} 