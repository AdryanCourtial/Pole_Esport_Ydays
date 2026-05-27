export const generateArray = (number: number) => Array.from(Array(number).keys())

export const FormatDate = (date: string) => {
    var options:Intl.DateTimeFormatOptions = { day: "2-digit", month: "2-digit", year: "2-digit"};
    const newDate =  new Date(date)
    return newDate.toLocaleDateString("fr-FR", options)
}

export const daysFr = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']; 
export const monthFr = ['Janvier', 'Fevrier', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Aout', 'Septembre', 'Octobre', 'Novembre', 'Decembre']; 

export const getMonthDays = (year: number, month: number) => {
    const date = new Date(year, month, 1);
    const days = [];

    while (date.getMonth() === month) {
        days.push({
            date: new Date(date),
            dayOfWeek: date.getDay(),    // 0 = dimanche ... 6 = samedi
            isThursday: date.getDay() === 4
        });

        date.setDate(date.getDate() + 1);
    }

    return days;
}

export const ParseDateToString = (date: Date) => {
    const year = date.getFullYear();
    const month = monthFr[date.getMonth()];
    const day = daysFr[date.getDay()];
    return { year, month, day };
}

export const ParseDateToHourString = (date: Date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();

    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
    const formattedHours = hours < 10 ? '0' + hours : hours;
    
    return '' + formattedHours + 'h' + formattedMinutes;
}

export const getMonthDaysFr = (year: number, month: number) => {
    const date = new Date(year, month, 1);
    const days = [];

    while (date.getMonth() === month) {
        days.push({
            date: new Date(date),
            label: daysFr[date.getDay()],
            isSunday: date.getDay() === 4
        });
        date.setDate(date.getDate() + 1);
    }

    return days;
}

export const getTheLastDayOfMonth = (year: number, month: number) => {
    const currentDate = new Date(year, month);
    const currentDay = currentDate.getDay();
    const offsetToLastSunday = (currentDay + 7) % 7;
    const lastSundayDate = new Date(currentDate);
    lastSundayDate.setDate(currentDate.getDate() - offsetToLastSunday);

    return lastSundayDate;
}

export const getMonthDaysFromDate = (date: Date, month: number) => {
    const days = [];

    while (date.getMonth() === month || date.getMonth() === infiniteCarousel((month + -1), 0, 11)) {
        days.push({
            date: new Date(date),
            label: daysFr[date.getDay()],
            offset: date.getMonth() === month ? false : true
        });
        date.setDate(date.getDate() + 1);
    }

    console.log(days)
    return days;
}

export const infiniteCarousel = (num: number, min: number, max: number) => {
    if (num < min) return max;
    if (num > max) return min;
    return num;
}