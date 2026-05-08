// content.js — TDTU Survey Bot (per-question ratings)

const FALLBACK_QUESTIONS = 18;

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "GET_SUBJECTS") {
        const table = document.getElementById("gvMonHoc");
        if (!table) {
            sendResponse({ subjects: [] });
            return;
        }

        const rows = Array.from(table.querySelectorAll("tr")).slice(1);
        const subjectData = rows.map((row, index) => {
            const cells = row.querySelectorAll("td");
            if (cells.length < 8) return null;

            const status = cells[6].innerText.trim();
            if (status.includes("Đã đánh giá")) return null;

            return {
                index: index + 1,
                id: cells[1].innerText.trim(),
                name: cells[2].innerText.trim(),
                group: cells[3].innerText.trim(),
                subGroup: cells[4].innerText.trim(),
                teacher: cells[5].innerText.trim(),
                status: status,
            };
        }).filter(item => item !== null);

        sendResponse({ subjects: subjectData });
    }

    if (request.action === "START_QUEUE") {
        processQueue();
    }
});

async function processQueue() {
    const data = await chrome.storage.local.get(['survey_queue', 'is_running']);
    if (!data.is_running) return;

    // 1. Trang chọn môn — click vào môn cần đánh giá
    if (window.location.href.includes("choosesurveymkn.aspx")) {
        const queue = data.survey_queue || [];
        const table = document.getElementById("gvMonHoc");
        if (!table) return;

        const rows = Array.from(table.querySelectorAll("tr")).slice(1);

        for (let sub of queue) {
            const row = rows.find(r => {
                const c = r.querySelectorAll("td");
                return c.length >= 8 &&
                    c[1].innerText.trim() === sub.id &&
                    c[3].innerText.trim() === sub.group &&
                    c[4].innerText.trim() === sub.subGroup &&
                    c[5].innerText.trim() === sub.teacher &&
                    c[6].innerText.trim().includes("Chưa đánh giá");
            });

            if (row) {
                const link = row.querySelector("a");
                if (link) {
                    const ratings = Array.isArray(sub.ratings) && sub.ratings.length > 0
                        ? sub.ratings
                        : Array(FALLBACK_QUESTIONS).fill(6);
                    await chrome.storage.local.set({ current_ratings: ratings });
                    link.click();
                    return;
                }
            }
        }

        // Hết queue: đánh dấu hoàn tất
        const total = queue.length;
        const stillPending = queue.filter(sub => rows.some(r => {
            const c = r.querySelectorAll("td");
            return c.length >= 8 &&
                c[1].innerText.trim() === sub.id &&
                c[3].innerText.trim() === sub.group &&
                c[4].innerText.trim() === sub.subGroup &&
                c[5].innerText.trim() === sub.teacher &&
                c[6].innerText.trim().includes("Chưa đánh giá");
        })).length;
        const completed = Math.max(0, total - stillPending);

        chrome.storage.local.set({
            is_running: false,
            is_completed: true,
            completed_count: completed,
            total_count: total,
        });
        chrome.storage.local.remove(['survey_queue', 'current_ratings']);
        return;
    }

    // 2. Trang khảo sát — fill ratings rồi submit
    if (window.location.href.includes("Survey.aspx")) {
        const { current_ratings } = await chrome.storage.local.get(['current_ratings']);
        const ratings = Array.isArray(current_ratings) && current_ratings.length > 0
            ? current_ratings
            : Array(FALLBACK_QUESTIONS).fill(6);

        // Gom radio theo group (mỗi group = 1 câu)
        const radios = document.querySelectorAll('input[type="radio"]');
        const groups = {};
        const order = [];
        radios.forEach(r => {
            if (!(r.name in groups)) {
                groups[r.name] = [];
                order.push(r.name);
            }
            groups[r.name].push(r);
        });

        // Apply ratings[i] vào group thứ i theo DOM order
        ratings.forEach((rating, i) => {
            const g = groups[order[i]];
            if (g && g[rating - 1]) {
                g[rating - 1].checked = true;
                g[rating - 1].dispatchEvent(new Event('change', { bubbles: true }));
            }
        });

        // Đề phòng form có nhiều câu hơn ratings: fill phần dư bằng giá trị cuối
        if (order.length > ratings.length && ratings.length > 0) {
            const lastVal = ratings[ratings.length - 1];
            for (let i = ratings.length; i < order.length; i++) {
                const g = groups[order[i]];
                if (g && g[lastVal - 1]) {
                    g[lastVal - 1].checked = true;
                    g[lastVal - 1].dispatchEvent(new Event('change', { bubbles: true }));
                }
            }
        }

        /* 
        // Click submit - Đã tắt tự động nộp để người dùng kiểm tra lại và tự điền mục ý kiến
        const nextBtn = document.querySelector('input[value*="Tiếp tục"], input[value*="Gửi"], #btnNext, #btnSubmit');
        if (nextBtn) {
            setTimeout(() => nextBtn.click(), 800);
        }
        */
    }
}

if (window.location.href.includes("teaching-quality-survey.tdtu.edu.vn")) {
    processQueue();
}
