document.addEventListener("DOMContentLoaded", () => {
    const MAKE_WEBHOOK_URL = "https://hook.eu1.make.com/bfpsaq6glgvs2jbl7j67qfy5bdsoc2yo";
    const countdownEl = document.getElementById("countdown");
    const testimonialsTrack = document.getElementById("testimonial-track");
    const manualOpinieTrack = document.getElementById("manual-opinie-track");
    const opinieLeft = document.getElementById("opinie-left");
    const opinieRight = document.getElementById("opinie-right");
    const faqButtons = document.querySelectorAll(".faq-q");
    const revealItems = document.querySelectorAll(".reveal");
    const leadForm = document.getElementById("lead-form");
    const formNote = document.getElementById("form-note");
    const leadSubmit = document.getElementById("lead-submit");
    const successModal = document.getElementById("success-modal");
    const modalMessengerCta = document.getElementById("modal-messenger-cta");

    const formatPlDate = (date) => {
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();
        return `${day}.${month}.${year}`;
    };

    const sendToWebhook = async (payload) => {
        const json = JSON.stringify(payload);

        try {
            const response = await fetch(MAKE_WEBHOOK_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: json
            });

            if (response.ok) {
                return true;
            }
        } catch (_err) {
            // Ignore and try CORS-safe fallback below.
        }

        try {
            await fetch(MAKE_WEBHOOK_URL, {
                method: "POST",
                mode: "no-cors",
                headers: {
                    "Content-Type": "text/plain;charset=UTF-8"
                },
                body: json
            });
            return true;
        } catch (_err) {
            // Ignore and try beacon fallback below.
        }

        if (navigator.sendBeacon) {
            const blob = new Blob([json], { type: "text/plain;charset=UTF-8" });
            return navigator.sendBeacon(MAKE_WEBHOOK_URL, blob);
        }

        return false;
    };

    const attachAssetFallback = () => {
        const assetMap = {
            "logo.jpg": "https://i.imgur.com/uQ7bukm.jpg",
            "avatar-1.jpg": "https://i.imgur.com/0TfN0lO.jpg",
            "avatar-2.jpg": "https://i.imgur.com/10oqnhg.jpg",
            "avatar-3.jpg": "https://i.imgur.com/IVFPXRn.jpg",
            "avatar-4.jpg": "https://i.imgur.com/mLd6pfC.jpg",
            "avatar-5.jpg": "https://i.imgur.com/xCAqDdT.jpg",
            "avatar-6.jpg": "https://i.imgur.com/yzlWihj.jpg",
            "avatar-7.jpg": "https://i.imgur.com/l043q7p.jpg",
            "avatar-8.jpg": "https://i.imgur.com/YDfNdQF.jpg",
            "result-alicja.jpg": "https://i.imgur.com/G3136sz.jpg",
            "result-katarzyna.jpg": "https://i.imgur.com/qth5sui.jpg",
            "result-ewa.jpg": "https://i.imgur.com/AMOahqf.jpg",
            "result-eliza.jpg": "https://i.imgur.com/ggnI8QP.jpg",
            "result-marzena.jpg": "https://i.imgur.com/nrq4jz7.jpg",
            "result-iwona.jpg": "https://i.imgur.com/U6R2Mus.jpg",
            "pIMAdbZ.jpg": "https://i.imgur.com/pIMAdbZ.jpg",
            "izdusyc.jpg": "https://i.imgur.com/izdusyc.jpg",
            "BPYf3uP.jpg": "https://i.imgur.com/BPYf3uP.jpg",
            "4xnLcpI.jpg": "https://i.imgur.com/4xnLcpI.jpg",
            "MB6M3Fw.jpg": "https://i.imgur.com/MB6M3Fw.jpg",
            "k8Q9XhN.jpg": "https://i.imgur.com/k8Q9XhN.jpg",
            "iGKIZUe.jpg": "https://i.imgur.com/iGKIZUe.jpg"
        };

        document.querySelectorAll("img[src]").forEach((img) => {
            img.addEventListener("error", () => {
                const fileName = img.getAttribute("src").split("/").pop();
                const fallback = assetMap[fileName];
                if (fallback) {
                    img.src = fallback;
                }
            });
        });

        const videoSource = document.querySelector("video source[src*='img/program.mp4']");
        if (videoSource) {
            videoSource.addEventListener("error", () => {
                videoSource.src = "https://i.imgur.com/khVXC0w.mp4";
                const player = videoSource.parentElement;
                if (player && player.tagName === "VIDEO") {
                    player.load();
                }
            });
        }
    };

    attachAssetFallback();

    const testimonials = [
        {
            author: "Anna, Opole",
            text: "Po kilku spotkaniach twarz jest napieta, a owal wyraznie sie poprawil. Bez sztucznego efektu."
        },
        {
            author: "Ewa, Nysa",
            text: "To pierwsza metoda, po ktorej ludzie pytaja, czy bylam na urlopie. Wygladam swiezo i lekko."
        },
        {
            author: "Katarzyna, Brzeg",
            text: "Mniej opuchlizny pod oczami, gladsza skora i duzo lepsze samopoczucie."
        },
        {
            author: "Monika, Prudnik",
            text: "W koncu znalazlam naturalna alternatywe dla inwazyjnych zabiegow. Efekt jest elegancki i kobiecy."
        },
        {
            author: "Barbara, Strzelce Opolskie",
            text: "Profesjonalnie, konkretnie i bardzo skutecznie. Polecam kazdej kobiecie po 35 roku zycia."
        }
    ];

    if (testimonialsTrack) {
        const repeated = [...testimonials, ...testimonials];
        repeated.forEach((item) => {
            const card = document.createElement("article");
            card.className = "t-card";
            card.innerHTML = `<strong>${item.author}</strong><p>${item.text}</p>`;
            testimonialsTrack.appendChild(card);
        });
    }

    if (manualOpinieTrack && opinieLeft && opinieRight) {
        const scrollStep = () => Math.min(360, Math.round(manualOpinieTrack.clientWidth * 0.9));

        opinieLeft.addEventListener("click", () => {
            manualOpinieTrack.scrollBy({ left: -scrollStep(), behavior: "smooth" });
        });

        opinieRight.addEventListener("click", () => {
            manualOpinieTrack.scrollBy({ left: scrollStep(), behavior: "smooth" });
        });
    }

    if (countdownEl) {
        const endAtKey = "lp_offer_end_at_20";
        const now = Date.now();
        const saved = Number(localStorage.getItem(endAtKey));
        const endAt = saved && saved > now ? saved : now + 20 * 60 * 1000;
        localStorage.setItem(endAtKey, String(endAt));

        const tick = () => {
            const diff = Math.max(0, endAt - Date.now());
            const totalSec = Math.floor(diff / 1000);
            const min = String(Math.floor(totalSec / 60)).padStart(2, "0");
            const sec = String(totalSec % 60).padStart(2, "0");
            countdownEl.textContent = `${min}:${sec}`;
            if (diff <= 0) {
                localStorage.removeItem(endAtKey);
            }
        };

        tick();
        setInterval(tick, 1000);
    }

    faqButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const container = button.parentElement;
            const answer = button.nextElementSibling;
            const isOpen = container.classList.contains("is-open");

            faqButtons.forEach((otherBtn) => {
                const item = otherBtn.parentElement;
                const panel = otherBtn.nextElementSibling;
                item.classList.remove("is-open");
                panel.style.maxHeight = null;
            });

            if (!isOpen) {
                container.classList.add("is-open");
                answer.style.maxHeight = `${answer.scrollHeight}px`;
            }
        });
    });

    if ("IntersectionObserver" in window) {
        revealItems.forEach((item) => item.classList.add("animate-ready"));

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        revealItems.forEach((item) => observer.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add("is-visible"));
    }

    if (leadForm && formNote) {
        const nameInput = document.getElementById("name");
        const phoneInput = document.getElementById("phone");
        const emailInput = document.getElementById("email");
        const consentInput = document.getElementById("consent");

        const isContactFormValid = () => {
            const name = nameInput.value.trim();
            const phone = phoneInput.value.trim();
            const email = emailInput.value.trim();
            const consent = consentInput.checked;
            const emailOk = emailInput.checkValidity();
            return Boolean(name && phone && email && consent && emailOk);
        };

        const updateSubmitState = () => {
            if (!leadSubmit) return;
            leadSubmit.disabled = !isContactFormValid();
        };

        [nameInput, phoneInput, emailInput].forEach((input) => {
            input.addEventListener("input", updateSubmitState);
        });
        consentInput.addEventListener("change", updateSubmitState);
        updateSubmitState();

        leadForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const email = document.getElementById("email").value.trim();
            const consent = document.getElementById("consent").checked;

            if (!name || !phone || !email || !consent) {
                formNote.style.color = "#b3261e";
                formNote.textContent = "Uzupełnij wszystkie pola i zaakceptuj politykę prywatności.";
                return;
            }

            const webhookPayload = {
                date: formatPlDate(new Date()),
                name,
                tel: phone,
                mail: email
            };

            formNote.style.color = "#645d56";
            formNote.textContent = "Wysyłam formularz...";

            try {
                const sent = await sendToWebhook(webhookPayload);
                if (!sent) {
                    throw new Error("Webhook send failed");
                }

                formNote.textContent = "";
                leadForm.reset();
                updateSubmitState();

                if (successModal) {
                    successModal.classList.add("is-open");
                    successModal.setAttribute("aria-hidden", "false");
                }
            } catch (_err) {
                formNote.style.color = "#b3261e";
                formNote.textContent = "Nie udało się wysłać formularza. Spróbuj ponownie za chwilę.";
            }
        });
    }

    if (successModal && modalMessengerCta) {
        modalMessengerCta.addEventListener("click", () => {
            successModal.classList.remove("is-open");
            successModal.setAttribute("aria-hidden", "true");
        });

        successModal.addEventListener("click", (event) => {
            if (event.target === successModal) {
                successModal.classList.remove("is-open");
                successModal.setAttribute("aria-hidden", "true");
            }
        });
    }
});
