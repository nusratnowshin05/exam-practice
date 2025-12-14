const uptodatetime = () => {
    const timeContainer = document.getElementById("uptodate");
    if(timeContainer) {
        const now = new Date ();
        const localformat = now.toLocaleString("en-US", {
            weekday: "long",
            year:"numeric",
            month: "long",
            day: "2-digit",
            hour : "2-digit",
            minute : "2-digit",
            second : "2-digit",
            hour12 : true,
        })
        timeContainer.innerHTML = localformat;
    }
};

setInterval(uptodatetime, 1000)