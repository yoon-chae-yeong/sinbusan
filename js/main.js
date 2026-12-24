const ADDRESS = "부산 수영구 무학로9번길 6";

const gallery = [
  "assets/gallery-01.jpg",
  "assets/gallery-02.jpg",
  "assets/gallery-03.jpg",
  "assets/gallery-04.jpg",
  "assets/gallery-05.jpg",
  "assets/gallery-06.jpg",
  "assets/gallery-07.jpg",
];

const accounts = {
  groom: [
    { rel: "신랑", name: "송현준", bank: "국민은행", number: "123456-78-901234" },
    { rel: "아버지", name: "송진구", bank: "신한은행", number: "110-123-456789" },
    { rel: "어머니", name: "민복실", bank: "농협은행", number: "302-1234-5678-91" },
  ],
  bride: [
    { rel: "신부", name: "윤채영", bank: "카카오뱅크", number: "3333-12-3456789" },
    { rel: "아버지", name: "윤석혈", bank: "우리은행", number: "1002-123-456789" },
    { rel: "어머니", name: "이재영", bank: "하나은행", number: "123-456789-01234" },
  ],
};

const toastEl = document.getElementById("toast");
let toastTimer = 0;
let lightboxIndex = 0;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
}

async function copyText(text, okMessage) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(okMessage);
  } catch {
    showToast("복사에 실패했습니다.");
  }
}

function renderDday() {
  const viewDay = new Date(2026, 11, 26);
  const weddingDay = new Date(2027, 4, 15);
  const diff = Math.round((weddingDay - viewDay) / 86400000);
  const el = document.getElementById("dday");
  if (diff > 0) {
    el.innerHTML = `<span class="dday-text">앞으로 <strong>${diff}일</strong> 남았어요</span>`;
  } else if (diff === 0) {
    el.innerHTML = `<span class="dday-text"><strong>오늘</strong>이 예식일입니다</span>`;
  } else {
    el.innerHTML = `<span class="dday-text">예식일로부터 <strong>${Math.abs(diff)}일</strong>이 지났어요</span>`;
  }
}

function openSheet(id) {
  document.getElementById(id).hidden = false;
}

function closeSheet(id) {
  document.getElementById(id).hidden = true;
}

function renderAccounts(side) {
  const title = side === "groom" ? "신랑 측 마음 전하실 곳" : "신부 측 마음 전하실 곳";
  document.getElementById("account-sheet-title").textContent = title;
  document.getElementById("account-list").innerHTML = accounts[side]
    .map(
      (item) => `
      <div class="account-card">
        <p class="rel">${item.rel}</p>
        <p>${item.name}</p>
        <p>${item.bank} ${item.number}</p>
        <div class="account-actions">
          <button type="button" class="ghost-btn" data-copy="${item.bank} ${item.number}">계좌 복사</button>
        </div>
      </div>`
    )
    .join("");
}

function openLightbox(index) {
  lightboxIndex = index;
  const box = document.getElementById("lightbox");
  document.getElementById("lightbox-image").src = gallery[lightboxIndex];
  box.hidden = false;
}

function moveLightbox(step) {
  lightboxIndex = (lightboxIndex + step + gallery.length) % gallery.length;
  document.getElementById("lightbox-image").src = gallery[lightboxIndex];
}

renderDday();

document.getElementById("copy-address").addEventListener("click", () => {
  copyText(ADDRESS, "주소가 복사되었습니다.");
});

document.getElementById("copy-venue").addEventListener("click", () => {
  copyText(`부산 신부산교회, ${ADDRESS}`, "예식장 주소가 복사되었습니다.");
});

document.querySelectorAll("[data-account]").forEach((btn) => {
  btn.addEventListener("click", () => {
    renderAccounts(btn.dataset.account);
    openSheet("account-sheet");
  });
});

document.getElementById("flower-btn").addEventListener("click", () => {
  openSheet("flower-sheet");
});

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => closeSheet(btn.dataset.close));
});

document.querySelectorAll(".sheet-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) backdrop.hidden = true;
  });
});

document.getElementById("account-list").addEventListener("click", (event) => {
  const btn = event.target.closest("[data-copy]");
  if (btn) copyText(btn.dataset.copy, "계좌번호가 복사되었습니다.");
});

document.querySelectorAll(".photo-open").forEach((btn) => {
  btn.addEventListener("click", () => openLightbox(Number(btn.dataset.index)));
});

document.getElementById("lightbox-close").addEventListener("click", () => {
  document.getElementById("lightbox").hidden = true;
});
document.getElementById("lightbox-prev").addEventListener("click", () => moveLightbox(-1));
document.getElementById("lightbox-next").addEventListener("click", () => moveLightbox(1));
document.getElementById("lightbox").addEventListener("click", (event) => {
  if (event.target.id === "lightbox") event.currentTarget.hidden = true;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.getElementById("lightbox").hidden = true;
    document.querySelectorAll(".sheet-backdrop").forEach((el) => {
      el.hidden = true;
    });
  }
});
