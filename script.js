(function () {
    "use strict";

    const translations = {
        en: {
            pageTitle: "Emma & Rory — Wedding Invitation",
            metaDescription: "Join Emma and Rory for their wedding in Adjudeni and Roman, Romania, on 8 August 2027.",
            ogDescription: "Join us for our wedding in Romania on 8 August 2027.",
            locale: "en_IE",
            tagline: "You are cordially invited",
            weddingDate: "Sunday, 8 August 2027",
            at: "at ",
            weddingTime: "Two o'clock in the afternoon",
            invitation: "We would be honoured by your presence as we exchange vows and begin our new chapter together.",
            dinner: "Dinner & dancing",
            toFollow: " to follow.",
            schedule: "Wedding schedule",
            timeNoon: "12 PM",
            preParty: "Pre-party",
            address: "Strada Macului nr. 7<br>Adjudeni, Romania",
            viewMap: "View map",
            timeTwo: "2 PM",
            ceremony: "Ceremony",
            churchName: "Biserica Coborârea<br>Sfântului Duh",
            timeSix: "6 PM",
            reception: "Reception",
            hotelAddress: "Mariko Inn<br>Roman, Romania",
            dayTwo: "Day 2",
            afterParty: "After-party",
            travelInfo: "Travel and accommodation information",
            travel: "Travel",
            travelText: "Iași and Bacău are the nearest airports, both around one hour away. Please choose whichever works best for you.",
            dressCode: "Dress code",
            formal: "Formal",
            formalText: "Suited & elegant evening attire.",
            accommodation: "Accommodation",
            accommodationText: "Rooms are available at Mariko Inn at a discounted rate.",
            respondBy: "Kindly respond by",
            rsvpDate: "1 May 2027",
            fullName: "Full name",
            namePlaceholder: "e.g. Rory Murnane",
            attending: "Will you attend?",
            accepts: "Joyfully accepts",
            declines: "Sadly declines",
            plusOneQuestion: "Will you bring a plus one?",
            yes: "Yes",
            no: "No",
            plusOneName: "Name of your plus one",
            plusOnePlaceholder: "e.g. Emma Dancă",
            bringingChildren: "Will you be bringing children?",
            kidsNumber: "How many children?",
            kidsPlaceholder: "e.g. 2",
            dietary: "Dietary requirements",
            dietaryPlaceholder: "Allergies or dietary preferences",
            sendReply: "Send reply",
            sending: "Sending…",
            noScript: "Please enable JavaScript to submit the RSVP, or contact Emma and Rory directly.",
            googleFormTitle: "Google Forms submission",
            footer: "We can't wait to celebrate with you",
            switchLanguage: "Switch language to Romanian",
            messages: {
                pleaseName: "Please enter your full name.",
                pleaseAttend: "Please indicate whether you can attend.",
                pleasePlusOne: "Please indicate if you are bringing a plus one.",
                pleaseGuestName: "Please enter the name of your plus one.",
                pleaseKids: "Please indicate if you are bringing children.",
                invalidKids: "Please enter a whole number of children between 1 and 5.",
                sending: "Sending your RSVP…",
                submitted: "Thank you — your RSVP has been submitted.",
                submissionCheck: "Your RSVP was submitted. If it does not appear in your records, please try again."
            }
        },
        ro: {
            pageTitle: "Emma & Rory — Invitație la nuntă",
            metaDescription: "Vă invităm să sărbătoriți alături de Emma și Rory la nunta lor din Adjudeni și Roman, România, pe 8 august 2027.",
            ogDescription: "Vă invităm la nunta noastră din România, pe 8 august 2027.",
            locale: "ro_RO",
            tagline: "Vă invităm cu drag",
            weddingDate: "Duminică, 8 august 2027",
            at: "la ",
            weddingTime: "ora 14:00",
            invitation: "Ne-ar face o deosebită plăcere să ne fiți alături când ne unim destinele și începem un nou capitol împreună.",
            dinner: "Cină și dans",
            toFollow: " după ceremonie.",
            schedule: "Programul nunții",
            timeNoon: "12:00",
            preParty: "Întâlnire înainte de nuntă",
            address: "Strada Macului nr. 7<br>Adjudeni, România",
            viewMap: "Vezi harta",
            timeTwo: "14:00",
            ceremony: "Ceremonie",
            churchName: "Biserica Coborârea<br>Sfântului Duh",
            timeSix: "18:00",
            reception: "Recepție",
            hotelAddress: "Mariko Inn<br>Roman, România",
            dayTwo: "Ziua 2",
            afterParty: "Petrecerea de a doua zi",
            travelInfo: "Informații despre călătorie și cazare",
            travel: "Călătorie",
            travelText: "Cele mai apropiate aeroporturi sunt Iași și Bacău, ambele la aproximativ o oră distanță. Vă rugăm să alegeți varianta potrivită pentru dumneavoastră.",
            dressCode: "Ținută",
            formal: "Elegantă",
            formalText: "Ținută elegantă de seară.",
            accommodation: "Cazare",
            accommodationText: "Sunt disponibile camere la Mariko Inn, la un tarif redus.",
            respondBy: "Vă rugăm să confirmați până la",
            rsvpDate: "1 mai 2027",
            fullName: "Numele complet",
            namePlaceholder: "de ex. Rory Murnane",
            attending: "Veți participa?",
            accepts: "Da, cu drag",
            declines: "Nu pot participa, cu regret",
            plusOneQuestion: "Veți veni însoțit(ă)?",
            yes: "Da",
            no: "Nu",
            plusOneName: "Numele persoanei însoțitoare",
            plusOnePlaceholder: "de ex. Emma Dancă",
            bringingChildren: "Veți veni cu copii?",
            kidsNumber: "Câți copii veți aduce?",
            kidsPlaceholder: "de ex. 2",
            dietary: "Preferințe sau restricții alimentare",
            dietaryPlaceholder: "Alergii sau preferințe alimentare",
            sendReply: "Trimite răspunsul",
            sending: "Se trimite…",
            noScript: "Activați JavaScript pentru a trimite răspunsul sau contactați-i direct pe Emma și Rory.",
            googleFormTitle: "Trimitere prin Google Forms",
            footer: "Abia așteptăm să sărbătorim împreună",
            switchLanguage: "Schimbați limba în engleză",
            messages: {
                pleaseName: "Vă rugăm să introduceți numele complet.",
                pleaseAttend: "Vă rugăm să indicați dacă veți participa.",
                pleasePlusOne: "Vă rugăm să indicați dacă veți veni însoțit(ă).",
                pleaseGuestName: "Vă rugăm să introduceți numele persoanei însoțitoare.",
                pleaseKids: "Vă rugăm să indicați dacă veți veni cu copii.",
                invalidKids: "Introduceți un număr întreg de copii între 1 și 5.",
                sending: "Se trimite confirmarea…",
                submitted: "Vă mulțumim — răspunsul dumneavoastră a fost trimis.",
                submissionCheck: "Răspunsul a fost trimis. Dacă nu apare în înregistrări, vă rugăm să încercați din nou."
            }
        }
    };

    const FORM_RESPONSE_URL =
        "https://docs.google.com/forms/d/e/1FAIpQLScRpF-h6R60NL0hIjPhjo4PKW49rXpjrjHubC_1s5FzxLqpWw/formResponse";

    const languageToggle = document.getElementById("languageToggle");
    const form = document.getElementById("rsvpForm");
    const statusEl = document.getElementById("formStatus");
    const submitBtn = document.getElementById("submitBtn");
    const nameInput = document.getElementById("name");
    const attendanceDetails = document.getElementById("attendanceDetails");
    const plusOneNameGroup = document.getElementById("plusOneNameGroup");
    const plusOneNameInput = document.getElementById("plusOneName");
    const plusOneYes = document.getElementById("plusOneYes");
    const kidsNumberGroup = document.getElementById("kidsNumberGroup");
    const kidsNumberInput = document.getElementById("kidsNumber");
    const bringingKidsYes = document.getElementById("bringingKidsYes");
    const frame = document.querySelector('iframe[name="googleFormSubmit"]');
    let currentLanguage = "en";
    let statusKey = "";
    let statusType = "";

    if (!form) {
        return;
    }

    function translate(key) {
        return translations[currentLanguage][key];
    }

    function setStatus(key, type) {
        statusKey = key;
        statusType = type;
        statusEl.textContent = key ? translate("messages")[key] : "";
        statusEl.className = "form-status" + (type ? " " + type : "");
    }

    function applyLanguage(language) {
        currentLanguage = language;
        document.documentElement.lang = language;
        document.querySelectorAll("[data-i18n]").forEach(function (element) {
            element.textContent = translate(element.dataset.i18n);
        });
        document.querySelectorAll("[data-i18n-html]").forEach(function (element) {
            element.innerHTML = translate(element.dataset.i18nHtml);
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
            element.placeholder = translate(element.dataset.i18nPlaceholder);
        });
        document.querySelectorAll("[data-i18n-title]").forEach(function (element) {
            element.title = translate(element.dataset.i18nTitle);
        });
        document.querySelectorAll("[data-i18n-aria]").forEach(function (element) {
            element.setAttribute("aria-label", translate(element.dataset.i18nAria));
        });
        document.querySelectorAll("[data-i18n-content]").forEach(function (element) {
            element.content = translate(element.dataset.i18nContent);
        });

        languageToggle.textContent = language === "en" ? "Română" : "English";
        languageToggle.setAttribute("aria-label", translations[language].switchLanguage);
        languageToggle.setAttribute("aria-pressed", String(language === "ro"));
        submitBtn.textContent = submitBtn.disabled ? translate("sending") : translate("sendReply");
        document.title = translate("pageTitle");
        if (statusKey) {
            setStatus(statusKey, statusType);
        }
    }

    languageToggle.addEventListener("click", function () {
        applyLanguage(currentLanguage === "en" ? "ro" : "en");
    });
    applyLanguage(currentLanguage);

    function getCheckedValue(name) {
        const checked = form.querySelector('input[name="' + name + '"]:checked');
        return checked ? checked.value : "";
    }

    function syncConditionalFields() {
        const attendance = getCheckedValue("entry.74550471");
        const bringingPlusOne = plusOneYes.checked;
        const bringingChildren = bringingKidsYes.checked;

        if (attendance === "No") {
            attendanceDetails.hidden = true;
            attendanceDetails.querySelectorAll("input, textarea").forEach(function (field) {
                field.disabled = true;
            });
        } else {
            attendanceDetails.hidden = false;
            attendanceDetails.querySelectorAll("input, textarea").forEach(function (field) {
                field.disabled = false;
            });
        }

        plusOneNameGroup.hidden = !bringingPlusOne;
        plusOneNameInput.required = bringingPlusOne;
        if (!bringingPlusOne) {
            plusOneNameInput.value = "";
        }

        kidsNumberGroup.hidden = !bringingChildren;
        kidsNumberInput.required = bringingChildren;
        if (!bringingChildren) {
            kidsNumberInput.value = "";
        }
    }

    form.querySelectorAll('input[type="radio"]').forEach(function (radio) {
        radio.addEventListener("change", syncConditionalFields);
    });
    syncConditionalFields();

    frame.addEventListener("load", function () {
        if (!submitBtn.disabled) {
            return;
        }

        submitBtn.disabled = false;
        submitBtn.textContent = translate("sendReply");
        setStatus("submitted", "success");
        form.reset();
        syncConditionalFields();
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        setStatus("", "");

        const attendance = getCheckedValue("entry.74550471");

        if (!nameInput.value.trim()) {
            setStatus("pleaseName", "error");
            nameInput.focus();
            return;
        }

        if (!attendance) {
            setStatus("pleaseAttend", "error");
            form.querySelector('input[name="entry.74550471"]').focus();
            return;
        }

        if (attendance === "Yes") {
            if (!plusOneYes.checked && !document.getElementById("plusOneNo").checked) {
                setStatus("pleasePlusOne", "error");
                plusOneYes.focus();
                return;
            }

            if (plusOneYes.checked && !plusOneNameInput.value.trim()) {
                setStatus("pleaseGuestName", "error");
                plusOneNameInput.focus();
                return;
            }

            if (!bringingKidsYes.checked && !document.getElementById("bringingKidsNo").checked) {
                setStatus("pleaseKids", "error");
                bringingKidsYes.focus();
                return;
            }

            if (bringingKidsYes.checked) {
                const children = Number(kidsNumberInput.value);
                if (!Number.isInteger(children) || children < 1 || children > 5) {
                    setStatus("invalidKids", "error");
                    kidsNumberInput.focus();
                    return;
                }
            }
        }

        submitBtn.disabled = true;
        submitBtn.textContent = translate("sending");
        setStatus("sending", "");

        const params = new URLSearchParams();
        params.append("entry.157762896", nameInput.value.trim());
        params.append("entry.74550471", attendance);

        if (attendance === "Yes") {
            params.append("entry.1226570179", plusOneYes.checked ? "Yes" : "No");
            if (plusOneYes.checked) {
                params.append("entry.691256134", plusOneNameInput.value.trim());
            }
            params.append("entry.793789100", bringingKidsYes.checked ? "Yes" : "No");
            if (bringingKidsYes.checked) {
                params.append("entry.1861764166", String(Number(kidsNumberInput.value)));
            }
            params.append("entry.954996551", document.getElementById("dietary").value.trim());
        }

        form.action = FORM_RESPONSE_URL;
        form.method = "POST";
        form.target = "googleFormSubmit";

        const submissionForm = document.createElement("form");
        submissionForm.method = "POST";
        submissionForm.action = FORM_RESPONSE_URL;
        submissionForm.target = "googleFormSubmit";
        params.forEach(function (value, key) {
            const input = document.createElement("input");
            input.type = "hidden";
            input.name = key;
            input.value = value;
            submissionForm.appendChild(input);
        });
        document.body.appendChild(submissionForm);
        submissionForm.submit();
        submissionForm.remove();

        window.setTimeout(function () {
            if (submitBtn.disabled) {
                submitBtn.disabled = false;
                submitBtn.textContent = translate("sendReply");
                setStatus("submissionCheck", "success");
            }
        }, 5000);
    });
})();
