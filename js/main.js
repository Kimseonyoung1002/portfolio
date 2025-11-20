$(function() {
  // --- 원페이지 스크롤 ---
  let point = 0;
  $('section').mousewheel(function(event, delta){
    if(delta>0) point = $(this).prev().offset()?.top || 0;
    else point = $(this).next().offset()?.top || $(document).height();
    $('html,body').stop().animate({scrollTop:point},1000);
  });


const coin = document.querySelector(".coin");
const coinBox = document.querySelector(".coin-box");
const slogan = document.querySelector(".slogan");

// 동전 튀는 애니메이션 시작할 때
coin.addEventListener("animationstart", () => {
  coinBox.classList.add("shake");
  slogan.classList.add("bounce"); // 슬로건 반동
});

// 애니메이션 끝나면
coin.addEventListener("animationend", () => {
  coinBox.classList.remove("shake");
  coin.classList.remove("jump");
  slogan.classList.remove("bounce");
});

// 원래 setTimeout 대신, 애니메이션을 트리거하려면
setTimeout(() => {
  coin.classList.add("jump");
}, 1700);
 



// GSAP 애니메이션: 위아래 까딱
gsap.to(".hand, .hand-left", {
  y: -10,
  duration: 0.6,
  repeat: -1,
  yoyo: true,
  ease: "power1.inOut",
});




document.querySelectorAll('.hand').forEach(hand => {
  hand.addEventListener('click', () => {
    const modal = hand.closest('.modal');
    if (!modal) return;


    const targetItem = modal.querySelector('.modal-item:nth-child(3)');
    if (targetItem) {
      targetItem.scrollIntoView({
        behavior: 'smooth',
        inline: 'start',
        block: 'nearest'
      });
    }

    // 오른손 숨기고 왼손 보이기
    hand.classList.add('hidden');
    const handLeft = modal.querySelector('.hand-left');
    if (handLeft) handLeft.classList.remove('hidden');
  });
});


document.querySelectorAll('.hand-left').forEach(handLeft => {
  handLeft.addEventListener('click', () => {
    const modal = handLeft.closest('.modal');
    if (!modal) return;


    const targetItem = modal.querySelector('.modal-item:nth-child(1)');
    if (targetItem) {
      targetItem.scrollIntoView({
        behavior: 'smooth',
        inline: 'start',
        block: 'nearest'
      });
    }

    // 왼손 숨기고 오른손 보이기
    handLeft.classList.add('hidden');
    const hand = modal.querySelector('.hand');
    if (hand) hand.classList.remove('hidden');
  });
});

//IntersectionObserver: 프로필 등장
//jquery대신 fullpage.js + GSAP 했으나 실패
//JS (IntersectionObserver + GSAP)
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {
  const icon = document.querySelector('.falling-icon');

  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('active');
    }

    // 섹션 2, 3, 4에서만 실행
    if(entry.isIntersecting && ["2", "3", "4"].includes(entry.target.dataset.section)) {
      if(!icon.classList.contains('animated')){
        icon.classList.add('animated');

        gsap.to(icon, {
          duration: 6,
          y: window.innerHeight + 100,
          x: () => "+=" + gsap.utils.random(-100, 100),
          rotation: () => gsap.utils.random(-15, 15),
          ease: "power1.inOut",
          repeat: -1,
          yoyo: true
        });
      }
    }
  });
}, { threshold: 0.3 });

sections.forEach(sec => observer.observe(sec));




  // --- 모달 ---
document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target; 
    const modal = document.getElementById(targetId);
    if (modal) modal.style.display = 'flex';
  });
});

document.querySelectorAll('.modal .close').forEach(closeBtn => {
  closeBtn.addEventListener('click', () => {
    const modal = closeBtn.closest('.modal');
    modal.style.display = 'none';
  });
});

document.querySelectorAll('.modal').forEach(modal => {
  modal.addEventListener('click', e => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });
});

});


document.querySelectorAll('.modal').forEach(modal => {
  const tabButtons = modal.querySelectorAll('.tab-btn');
  const tabContents = modal.querySelectorAll('.tab-content');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const tabId = button.getAttribute('data-tab');

      // 현재 모달 내부에서만 버튼 active 변경
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // 현재 모달 내부에서만 콘텐츠 active 변경
      tabContents.forEach(content => content.classList.remove('active'));
      modal.querySelector('#' + tabId).classList.add('active');
    });
  });
});

/* TAB1 슬라이드 */
const wrapper = document.querySelector('#tab1 .slide-wrapper');
const slides = document.querySelectorAll('#tab1 .slide-item');
const prevBtn = document.querySelector('#tab1 .prev');
const nextBtn = document.querySelector('#tab1 .next');
const dots = document.querySelectorAll('#tab1 .dot'); // 인디케이터

let index = 0;

/* ---- 슬라이드 이동 ---- */
function updateSlide() {
    wrapper.style.transform = `translateX(-${index * 100}%)`;
    updateDots();
}

/* ---- 인디케이터(active) 갱신 ---- */
function updateDots() {
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
}

/* ---- prev 버튼 ---- */
prevBtn.addEventListener('click', () => {
    index--;
    if (index < 0) index = slides.length - 1; // 처음에서 → 마지막으로 루프
    updateSlide();
});

/* ---- next 버튼 ---- */
nextBtn.addEventListener('click', () => {
    index++;
    if (index >= slides.length) index = 0; // 마지막에서 → 처음으로 루프
    updateSlide();
});

/* ---- 인디케이터 클릭 이동 ---- */
dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
        index = i;
        updateSlide();
    });
});//side-tab1
