// determines if a restaurant is currently open based on Israel time
export const isRestaurantOpen = (openingHours) => {
    if (!openingHours || !openingHours.open || !openingHours.close) 
        return { isOpen: true, closingSoon: false };

    // get current time in Israel
    const israelTimeStr = new Date().toLocaleTimeString('en-US', {
        timeZone: 'Asia/Jerusalem',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit'
    });
    // convert current time to total minutes from the start of the day
    const [currentH, currentM] = israelTimeStr.split(':').map(Number);
    const currentMinutes = currentH * 60 + currentM;
    // convert open/close strings to minutes
    const [openH, openM] = openingHours.open.split(':').map(Number);
    const [closeH, closeM] = openingHours.close.split(':').map(Number);

    const openMinutes = openH * 60 + openM;
    let closeMinutes = closeH * 60 + closeM;
    // detect if the shift crosses midnight
    const isOvernight = closeMinutes < openMinutes;
    
    let isOpen = false;
    let minutesToClose = 0;

    if (!isOvernight) {
        isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;
        minutesToClose = closeMinutes - currentMinutes;
    } else {
        isOpen = currentMinutes >= openMinutes || currentMinutes < closeMinutes;
                if (currentMinutes >= openMinutes) {
            // calculate minutes left until closing across midnight
            minutesToClose = (closeMinutes + 24 * 60) - currentMinutes;
        } else {
            minutesToClose = closeMinutes - currentMinutes;
        }
    }
    // flag as 'closing soon' if open and less than 30 minutes remaining
    const closingSoon = isOpen && minutesToClose > 0 && minutesToClose <= 30;
    return { isOpen, closingSoon };
};