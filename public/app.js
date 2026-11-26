/* ==========================================================================
   SŌN 01 — Interactive Acoustic Engine, Hardware Renderer & Room Simulator
   ========================================================================== */

const state = {
  lang: 'ko',
  theme: 'light',
  finish: 'silver', // silver | obsidian | travertine
  qty: 1,
  audioActive: false,
  chord: 'dm9',
  roomMode: 'studio',
  warmth: 62,
  dispersion: 240,
  subBass: 24,
  activeLayer: 0,
  exploded: false,
  pointer: { x: 0.5, y: 0.5 },
  dialAngle: 0.4,
  roomSpace: 'hannam',
  speakerPos: { x: 0.5, y: 0.44 },
  draggingSpeaker: false,
};

/* ---------- Bilingual Dictionary (KR / EN) ---------- */
const I18N = {
  ko: {
    nav_acoustics: '음향 구조',
    nav_calibration: '캘리브레이션',
    nav_craft: '크래프트',
    nav_space: '공간 시뮬레이터',
    nav_editions: '에디션',
    audio_off: 'SOUND OFF',
    audio_on: 'LIVE AUDIO',
    cta_reserve: '예약하기',
    tel_object: 'OBJECT NO. 01 — MONOLITH',
    hero_eyebrow: 'ARCHITECTURAL SOUND INSTRUMENT',
    hero_line1: '소리를 조각하는',
    hero_line2: '건축적 모노리스.',
    hero_lead:
      'SŌN 01은 정밀 절삭된 항공 등급 알루미늄과 18.4kg 고밀도 현무암 코어가 결합된 단일 음향 오브제입니다. 공진 없는 순수한 정적 위에서 공간 전체를 감싸는 입체 음향을 구현합니다.',
    hero_cta_primary: '어쿠스틱 엔진 체험',
    hero_cta_audio: '하모닉 사운드 듣기',
    hero_cta_audio_stop: '사운드 정지',
    metric_bass: '초저역 주파수 하한',
    metric_thd: '전고조파 왜곡률 (THD)',
    metric_disp: '무지향성 음장 분산',
    stage_hint: '다이얼 클릭 · 마우스로 조명 탐색',
    ac_title_1: '형태가 곧 음향의',
    ac_title_2: '물리학이 될 때.',
    ac_desc:
      '불필요한 장식을 모두 덜어낸 기하학적 비례는 단순한 미학이 아닙니다. 내부 정재파를 완벽히 소거하고, 어느 위치에서나 동일한 위상 정합성을 유지하기 위한 건축적 해답입니다.',
    p1_title: '무공진 현무암 모노리스',
    p1_desc:
      'CNC 통절삭 알루미늄 셸 내부에 천연 현무암 복합 코어를 압입하여 최대 출력에서도 캐비닛 자체 진동을 0.01mm 미만으로 억제합니다.',
    p2_title: '360° 동축 음향 렌즈',
    p2_desc:
      '베릴륨 돔 트위터와 3,840개 마이크로 천공 음향 렌즈가 결합되어 스위트 스팟의 제약을 넘어 공간 전체에 균질한 사운드스테이지를 펼칩니다.',
    p3_title: '실시간 공간 적응 보정',
    p3_desc:
      '내장된 6채널 MEMS 어레이가 벽면 반사와 잔향 시간(RT60)을 밀리초 단위로 측정해 콘크리트, 원목, 석재 공간마다 최적의 주파수 응답을 자동 조율합니다.',
    cal_title_1: '직접 조율하고,',
    cal_title_2: '실시간으로 청음하다.',
    cal_desc:
      '브라운 아틀리에 계측기에서 영감을 받은 인터랙티브 캘리브레이션 데크입니다. 하모닉 테스트 톤을 켜고 공간 모드와 배음 다이얼을 직접 조작해 보세요.',
    ctrl_power: '01 // HARMONIC SYNTH ENGINE',
    ctrl_room: '02 // ARCHITECTURAL SPACE PRESET',
    ctrl_params: '03 // PARAMETRIC TUNING',
    deck_play_start: '하모닉 테스트 톤 재생',
    deck_play_stop: '하모닉 테스트 톤 정지',
    room_studio: '니어필드',
    room_gallery: '콘크리트',
    room_atrium: '대공간',
    param_warmth: '하모닉 온도 (Warmth)',
    param_dispersion: '공간 확산각 (Dispersion)',
    param_sub: '서브베이스 확장 (Sub-Bass)',
    craft_title_1: '0.02mm 공차로 완성된',
    craft_title_2: '정밀 기구 설계.',
    craft_desc:
      '스위스 정밀 가공과 서울 아틀리에의 수작업 아노다이징이 만났습니다. 아래 도면을 분해하여 SŌN 01의 4중 음향 레이어를 탐색해 보세요.',
    explode_btn: '분해도 펼치기',
    assemble_btn: '조립 상태로 닫기',
    spec_topo: '3-Way Active Coaxial · 1× 28mm 베릴륨 트위터, 1× 5.5" 카본 미드, 2× 6.5" 대향 우퍼',
    spec_amp: '4× 커스텀 GaN Class-D 모노블록 · 총 640W RMS 연속 출력',
    space_title_1: '어떤 건축 공간에서도',
    space_title_2: '완벽한 음장 균형.',
    space_desc:
      '도면 위의 SŌN 01 스피커 위치를 드래그해 보세요. 벽면 반사와 파동 간섭을 실시간으로 계산하여 공간 전체의 음압 균일도를 시각화합니다.',
    room_drag_hint: '스피커 포인트(●)를 드래그하여 배치 테스트',
    sp_hannam: '한남동 노출 콘크리트 갤러리',
    sp_hannam_d: '높은 반사율의 미장 벽면에 맞춰 2차 반사파를 위상 상쇄합니다.',
    sp_zurich: '취리히 오크 팀버 로프트',
    sp_zurich_d: '따뜻한 목재 흡음 특성을 반영해 중·고역 개방감을 극대화합니다.',
    sp_pavilion: '트래버틴 아트리움 라운지',
    sp_pavilion_d: '개방된 석재 대공간에서 360° 무지향성 음압을 균등하게 분산합니다.',
    quote_text:
      '“기계가 존재감을 과시하는 대신 건축의 여백 속으로 스며듭니다. 눈을 감으면 스피커의 위치는 사라지고 오직 순수한 음장만 남습니다.”',
    ed_title_1: '소량 번호 각인',
    ed_title_2: '아틀리에 에디션.',
    ed_desc: '모든 SŌN 01은 개별 무향실 측정 인증서와 고유 에디션 넘버가 각인되어 출고됩니다.',
    ed_silver: '로우 아노다이징 실버',
    ed_silver_d: '비드 블라스트 무광 알루미늄 + 시그널 버밀리온 다이얼',
    ed_obsidian: '옵시디언 바살트',
    ed_obsidian_d: '딥 블랙 하드 아노다이징 + 다크 현무암 모노리스 마감',
    ed_travertine: '웜 트래버틴 리미티드',
    ed_travertine_d: '샴페인 티타늄 셸 + 이탈리안 혼드 트래버틴 플린스 (50대 한정)',
    cfg_single: '싱글 모노리스',
    cfg_pair: '스테레오 페어',
    sum_finish: '선택 마감',
    sum_serial: '예상 시리얼',
    sum_delivery: '인도 일정',
    sum_delivery_val: '2026년 12월 · 화이트글러브 설치',
    sum_total: 'ESTIMATED TOTAL',
    sum_cta: '프라이빗 예약 및 청음 신청',
    sum_note: '예약금 결제 없이 한남동·취리히 프라이빗 리스닝 룸 청음 후 최종 결정하실 수 있습니다.',
    footer_book: '청음 세션 예약',
    modal_title: '프라이빗 예약 & 청음 신청',
    f_name: '성함',
    f_email: '이메일',
    f_lounge: '선호 리스닝 룸',
    f_submit: '고유 시리얼 예약 확정',
    suc_title: '프라이빗 예약 코드가 발급되었습니다.',
    suc_desc: '담당 어쿠스틱 큐레이터가 영업일 기준 24시간 이내에 프라이빗 청음 일정을 안내해 드립니다.',
    suc_done: '닫기',
  },
  en: {
    nav_acoustics: 'Acoustics',
    nav_calibration: 'Calibration',
    nav_craft: 'Craft',
    nav_space: 'Spatial Sim',
    nav_editions: 'Editions',
    audio_off: 'SOUND OFF',
    audio_on: 'LIVE AUDIO',
    cta_reserve: 'Reserve',
    tel_object: 'OBJECT NO. 01 — MONOLITH',
    hero_eyebrow: 'ARCHITECTURAL SOUND INSTRUMENT',
    hero_line1: 'Sound, sculpted',
    hero_line2: 'in stone & aluminum.',
    hero_lead:
      'SŌN 01 pairs CNC-milled aerospace aluminum with an 18.4 kg basalt inertial core. Engineered for zero enclosure resonance, it dissolves into architecture and fills rooms with holographic presence.',
    hero_cta_primary: 'Explore Acoustic Engine',
    hero_cta_audio: 'Audition Harmonic Tone',
    hero_cta_audio_stop: 'Stop Harmonic Tone',
    metric_bass: 'Sub-bass extension',
    metric_thd: 'Total harmonic distortion',
    metric_disp: 'Omnidirectional field',
    stage_hint: 'Click dial for sound · Move cursor to light',
    ac_title_1: 'When form becomes',
    ac_title_2: 'pure acoustic physics.',
    ac_desc:
      'Every chamfered edge and proportion eliminates internal standing waves while maintaining razor-sharp phase coherence across any listening axis.',
    p1_title: 'Zero-Resonance Basalt Core',
    p1_desc:
      'A dense natural basalt monolith bonded inside bead-blasted 6061-T6 aluminum suppresses cabinet vibration below 0.01 mm even at reference SPL.',
    p2_title: '360° Coaxial Acoustic Lens',
    p2_desc:
      'A 28 mm beryllium dome tweeter fires through 3,840 micro-perforated CNC bores, replacing the narrow sweet spot with an effortless room-wide stage.',
    p3_title: 'Adaptive Spatial Calibration',
    p3_desc:
      'Six embedded MEMS microphones continuously measure wall reflections and RT60 decay, tuning dispersion for concrete, timber, and stone interiors.',
    cal_title_1: 'Tune the acoustics,',
    cal_title_2: 'hear it in real time.',
    cal_desc:
      'Inspired by Braun laboratory instruments, this live Web Audio deck lets you audition harmonic voicings while shaping room profiles and frequency response.',
    ctrl_power: '01 // HARMONIC SYNTH ENGINE',
    ctrl_room: '02 // ARCHITECTURAL SPACE PRESET',
    ctrl_params: '03 // PARAMETRIC TUNING',
    deck_play_start: 'Play Harmonic Test Tone',
    deck_play_stop: 'Stop Harmonic Test Tone',
    room_studio: 'Nearfield',
    room_gallery: 'Concrete',
    room_atrium: 'Open Hall',
    param_warmth: 'Harmonic Warmth',
    param_dispersion: 'Spatial Dispersion',
    param_sub: 'Sub-Bass Extension',
    craft_title_1: 'Machined to 0.02 mm',
    craft_title_2: 'architectural tolerance.',
    craft_desc:
      'Swiss CNC machining meets hand-finished anodizing in Seoul. Expand the orthographic section below to inspect all four acoustic assemblies.',
    explode_btn: 'Explode Assembly',
    assemble_btn: 'Collapse Assembly',
    spec_topo: '3-Way Active Coaxial · 1× 28mm Beryllium Tweeter, 1× 5.5" Carbon Mid, 2× 6.5" Force-Canceling Woofers',
    spec_amp: '4× Custom GaN Class-D Monoblocks · 640W RMS Continuous Output',
    space_title_1: 'Effortless equilibrium',
    space_title_2: 'in every architecture.',
    space_desc:
      'Drag the SŌN 01 placement point across the floorplan to observe real-time wavefront reflections and room-wide pressure uniformity.',
    room_drag_hint: 'Drag the speaker marker (●) to test placement',
    sp_hannam: 'Hannam Concrete Gallery',
    sp_hannam_d: 'Phase-cancels secondary reflections off raw board-formed concrete walls.',
    sp_zurich: 'Zurich Oak Timber Loft',
    sp_zurich_d: 'Opens upper-harmonic air to complement warm natural timber absorption.',
    sp_pavilion: 'Travertine Atrium Lounge',
    sp_pavilion_d: 'Projects balanced 360° acoustic pressure across open stone architecture.',
    quote_text:
      '“Instead of demanding attention as machinery, SŌN recedes into architectural stillness. Close your eyes and the monolith vanishes into pure space.”',
    ed_title_1: 'Individually numbered',
    ed_title_2: 'atelier editions.',
    ed_desc: 'Every SŌN 01 ships with its anechoic measurement certificate and laser-etched serial number.',
    ed_silver: 'Raw Anodized Silver',
    ed_silver_d: 'Bead-blasted matte aluminum + Signal Vermilion rotary dial',
    ed_obsidian: 'Obsidian Basalt',
    ed_obsidian_d: 'Deep black hard anodizing + dark monolithic basalt plinth',
    ed_travertine: 'Warm Travertine Limited',
    ed_travertine_d: 'Champagne titanium shell + honed Italian travertine base (50 units)',
    cfg_single: 'Single Monolith',
    cfg_pair: 'Stereo Pair',
    sum_finish: 'Finish',
    sum_serial: 'Est. Serial',
    sum_delivery: 'Delivery',
    sum_delivery_val: 'Dec 2026 · White-Glove Setup',
    sum_total: 'ESTIMATED TOTAL',
    sum_cta: 'Request Private Allocation',
    sum_note: 'No deposit required today. Audition at our Seoul or Zurich listening room before confirming.',
    footer_book: 'Book Listening Room',
    modal_title: 'Private Allocation & Audition',
    f_name: 'Full Name',
    f_email: 'Email Address',
    f_lounge: 'Preferred Listening Room',
    f_submit: 'Confirm Serial Allocation',
    suc_title: 'Your allocation pass has been issued.',
    suc_desc: 'Our acoustic curator will contact you within 24 business hours to schedule your private session.',
    suc_done: 'Close',
  },
};

const ANATOMY_LAYERS = [
  {
    code: 'SUB-ASSEMBLY 01 / 04',
    title: { ko: '시그널 버밀리온 햅틱 인코더', en: 'Signal Vermilion Haptic Encoder' },
    desc: {
      ko: '비접촉 마그네틱 홀 센서를 내장한 절삭 알루미늄 로터리 다이얼입니다. 0.5dB 단위의 정밀한 볼륨 제어와 물리적 무게감을 동시에 전달합니다.',
      en: 'A CNC-knurled rotary encoder paired with a contactless magnetic Hall sensor delivers silky 0.5 dB attenuation with calibrated rotational inertia.',
    },
    specs: [
      ['MATERIAL', 'Anodized 6061-T6'],
      ['RESOLUTION', '1,024 steps / rev'],
      ['TOLERANCE', '±0.015 mm'],
    ],
  },
  {
    code: 'SUB-ASSEMBLY 02 / 04',
    title: { ko: '3,840-홀 CNC 마이크로 음향 그릴', en: '3,840-Bore CNC Acoustic Grille' },
    desc: {
      ko: '5축 정밀 드릴링으로 가공된 피보나치 나선형 미세 천공 배열이 고역 회절을 억제하고 68%의 개방 음향 투과율을 확보합니다.',
      en: 'Five-axis drilled Fibonacci micro-perforations eliminate high-frequency diffraction while achieving 68% acoustic transparency.',
    },
    specs: [
      ['BORE COUNT', '3,840 micro-ports'],
      ['TRANSPARENCY', '68.4% open area'],
      ['FINISH', 'Micro-bead anodized'],
    ],
  },
  {
    code: 'SUB-ASSEMBLY 03 / 04',
    title: { ko: '베릴륨 동축 드라이버 & 웨이브가이드', en: 'Beryllium Coaxial Driver & Waveguide' },
    desc: {
      ko: '단일 음향 축에 정렬된 베릴륨 돔 트위터와 카본 미드레인지가 40kHz까지 왜곡 없는 시간 축 정합성을 유지합니다.',
      en: 'A point-source 28 mm beryllium dome and woven carbon midrange align acoustic centers for flawless transient coherence up to 40 kHz.',
    },
    specs: [
      ['TWEETER', '28 mm Pure Beryllium'],
      ['AMPLIFICATION', '640 W GaN Class-D'],
      ['THD @ 96 DB', '0.002%'],
    ],
  },
  {
    code: 'SUB-ASSEMBLY 04 / 04',
    title: { ko: '18.4kg 고밀도 현무암 관성 플린스', en: '18.4 kg Basalt Inertial Plinth' },
    desc: {
      ko: '대향 배치된 듀얼 6.5인치 우퍼의 반작용을 천연 현무암 모노리스 매스가 완벽히 흡수하여 초저역 22Hz까지 단단한 어택을 구현합니다.',
      en: 'Dual force-canceling 6.5" woofers couple directly into a monolithic basalt mass, anchoring deep 22 Hz bass with zero floor coloration.',
    },
    specs: [
      ['ENCLOSURE MASS', '18.4 kg Basalt Composite'],
      ['LOW EXTENSION', '22 Hz (-3 dB)'],
      ['ISOLATION', 'Elastomer Tri-Foot'],
    ],
  },
];

const EDITIONS = {
  silver: {
    code: 'RAW 6061-T6 SILVER',
    name: { ko: '로우 아노다이징 실버', en: 'Raw Anodized Silver' },
    krw: 4800000,
    usd: 3600,
    serial: 'NO. 0142 / 300',
  },
  obsidian: {
    code: 'OBSIDIAN BASALT',
    name: { ko: '옵시디언 바살트', en: 'Obsidian Basalt' },
    krw: 5100000,
    usd: 3850,
    serial: 'NO. 0089 / 300',
  },
  travertine: {
    code: 'WARM TRAVERTINE LTD',
    name: { ko: '웜 트래버틴 리미티드', en: 'Warm Travertine Limited' },
    krw: 5900000,
    usd: 4400,
    serial: 'NO. 0017 / 050',
  },
};

const ROOM_MODES = {
  studio: { rt60: '0.34 s', cutoffBoost: 1.0, spread: 0.72 },
  gallery: { rt60: '0.68 s', cutoffBoost: 1.25, spread: 0.9 },
  atrium: { rt60: '1.12 s', cutoffBoost: 1.48, spread: 1.0 },
};

const CHORDS = {
  dm9: [146.83, 220.0, 261.63, 329.63, 349.23],
  fmaj7: [174.61, 220.0, 261.63, 329.63, 392.0],
  pure432: [108.0, 216.0, 324.0, 432.0, 648.0],
};

/* ==========================================================================
   Web Audio API Generative Harmonic Engine
   ========================================================================== */
class HarmonicAudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.filter = null;
    this.analyser = null;
    this.oscillators = [];
    this.isRunning = false;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();

    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0001;

    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.value = 1100;
    this.filter.Q.value = 1.2;

    this.subBoost = this.ctx.createBiquadFilter();
    this.subBoost.type = 'lowshelf';
    this.subBoost.frequency.value = 95;
    this.subBoost.gain.value = 4;

    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 256;

    this.filter.connect(this.subBoost);
    this.subBoost.connect(this.master);
    this.master.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);
  }

  start() {
    this.init();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.stopOscillators();

    const freqs = CHORDS[state.chord] || CHORDS.dm9;
    const now = this.ctx.currentTime;

    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();

      osc.type = idx === 0 ? 'sine' : idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.detune.setValueAtTime((idx - 2) * 3.5, now);

      oscGain.gain.value = idx === 0 ? 0.24 : 0.12 / (1 + idx * 0.18);
      osc.connect(oscGain);
      oscGain.connect(this.filter);
      osc.start(now);

      this.oscillators.push({ osc, oscGain });
    });

    this.updateParams();
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now);
    this.master.gain.exponentialRampToValueAtTime(0.22, now + 0.65);
    this.isRunning = true;
  }

  stop() {
    if (!this.ctx || !this.isRunning) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now);
    this.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    setTimeout(() => {
      if (!state.audioActive) this.stopOscillators();
    }, 380);
    this.isRunning = false;
  }

  stopOscillators() {
    this.oscillators.forEach(({ osc }) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch (_) {}
    });
    this.oscillators = [];
  }

  updateParams() {
    if (!this.ctx || !this.filter) return;
    const now = this.ctx.currentTime;
    const mode = ROOM_MODES[state.roomMode];
    const cutoff = (320 + state.warmth * 16) * mode.cutoffBoost;
    this.filter.frequency.setTargetAtTime(cutoff, now, 0.12);
    this.filter.Q.setTargetAtTime(0.8 + (state.dispersion - 90) / 140, now, 0.12);
    const subGain = ((48 - state.subBass) / 26) * 9;
    this.subBoost.gain.setTargetAtTime(subGain, now, 0.12);
  }

  getEnergy() {
    if (!this.analyser || !this.isRunning) return 0;
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    let sum = 0;
    for (let i = 0; i < 32; i++) sum += data[i];
    return sum / (32 * 255);
  }
}

const audioEngine = new HarmonicAudioEngine();

/* ==========================================================================
   Hero Interactive Architectural Monolith Renderer (High-DPI Canvas)
   ========================================================================== */
function setupMonolithCanvas() {
  const canvas = document.getElementById('monolithCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let w = 0;
  let h = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    state.pointer.x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    state.pointer.y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
  });

  canvas.addEventListener('click', () => {
    toggleAudio();
    state.dialAngle += Math.PI * 0.35;
  });

  const FINISH_PALETTES = {
    silver: {
      bodyL: '#EAE7E0',
      bodyM: '#D8D4CB',
      bodyR: '#B6B2A8',
      edge: 'rgba(255,255,255,0.65)',
      baseL: '#4B4A47',
      baseR: '#232321',
      grille: '#242320',
      plinthTop: '#DDD7CB',
      plinthSide: '#C7BFB1',
    },
    obsidian: {
      bodyL: '#3B3B39',
      bodyM: '#222220',
      bodyR: '#111110',
      edge: 'rgba(255,255,255,0.18)',
      baseL: '#1B1B19',
      baseR: '#0B0B0A',
      grille: '#0A0A09',
      plinthTop: '#2E2D2A',
      plinthSide: '#1C1B19',
    },
    travertine: {
      bodyL: '#E9DFCE',
      bodyM: '#D5C5AE',
      bodyR: '#B4A186',
      edge: 'rgba(255,248,236,0.65)',
      baseL: '#B9A78E',
      baseR: '#8E7D67',
      grille: '#3A342B',
      plinthTop: '#E5DAC8',
      plinthSide: '#CBBCA4',
    },
  };

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    const isDark = state.theme === 'dark';
    const pal = FINISH_PALETTES[state.finish];
    const energy = state.audioActive ? 0.35 + audioEngine.getEnergy() * 1.4 : 0;
    const accent = isDark ? '#FF5026' : '#E8421B';

    const cx = w * 0.5;
    const cy = h * 0.49;
    const unitW = Math.min(w * 0.44, 198);
    const unitH = Math.min(h * 0.72, 310);
    const lx = (state.pointer.x - 0.5) * 44;
    const ly = (state.pointer.y - 0.5) * 24;

    // 1. Subtle architectural radial wall light (kept cleanly inside canvas bounds)
    const glowR = Math.min(w, h) * 0.46;
    const bgGlow = ctx.createRadialGradient(cx + lx * 0.9, cy - 18 + ly * 0.6, 10, cx, cy, glowR);
    bgGlow.addColorStop(0, isDark ? 'rgba(255,255,255,0.065)' : 'rgba(255,255,255,0.68)');
    bgGlow.addColorStop(0.7, isDark ? 'rgba(255,255,255,0.015)' : 'rgba(255,255,255,0.16)');
    bgGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, w, h);

    // 2. Ambient Acoustic Wave Ripples behind Monolith
    const ringCount = 4;
    for (let i = 0; i < ringCount; i++) {
      const phase = ((t * 0.00045 + i / ringCount) % 1);
      const r = unitW * 0.48 + phase * Math.min(w, h) * 0.36;
      const alpha = (1 - phase) * (state.audioActive ? 0.28 + energy * 0.16 : 0.09);
      ctx.beginPath();
      ctx.arc(cx, cy - unitH * 0.11, r, 0, Math.PI * 2);
      ctx.strokeStyle = state.audioActive
        ? `rgba(232, 66, 27, ${alpha.toFixed(3)})`
        : isDark
          ? `rgba(242, 239, 233, ${alpha.toFixed(3)})`
          : `rgba(20, 20, 19, ${alpha.toFixed(3)})`;
      ctx.lineWidth = state.audioActive ? 1.4 : 1;
      ctx.stroke();
    }

    // 3. Architectural Shadow under Plinth
    const plinthY = cy + unitH * 0.5 - 8;
    const shadowGrad = ctx.createRadialGradient(cx - lx * 0.35, plinthY + 28, 20, cx, plinthY + 28, unitW * 1.05);
    shadowGrad.addColorStop(0, isDark ? 'rgba(0,0,0,0.68)' : 'rgba(20,20,19,0.22)');
    shadowGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(cx - lx * 0.25, plinthY + 26, unitW * 0.95, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // 4. Honed Travertine Architectural Plinth
    const pw = unitW * 1.38;
    const ph = 26;
    const px = cx - pw / 2;
    ctx.fillStyle = pal.plinthSide;
    roundRect(ctx, px, plinthY + 4, pw, ph, 5);
    ctx.fill();
    ctx.fillStyle = pal.plinthTop;
    roundRect(ctx, px, plinthY, pw, 10, 4);
    ctx.fill();

    // 5. Monolith Lower Basalt Base
    const bx = cx - unitW / 2;
    const by = cy - unitH / 2;
    const baseH = unitH * 0.28;
    const baseGrad = ctx.createLinearGradient(bx, by, bx + unitW, by);
    baseGrad.addColorStop(0, pal.baseL);
    baseGrad.addColorStop(0.5 + lx * 0.004, pal.baseL);
    baseGrad.addColorStop(1, pal.baseR);

    ctx.save();
    roundRect(ctx, bx, by + unitH - baseH, unitW, baseH, [0, 0, 12, 12]);
    ctx.fillStyle = baseGrad;
    ctx.fill();
    ctx.restore();

    // 6. Monolith Upper CNC Aluminum Enclosure
    const upperH = unitH - baseH + 2;
    const bodyGrad = ctx.createLinearGradient(bx, by, bx + unitW, by);
    bodyGrad.addColorStop(0, pal.bodyL);
    bodyGrad.addColorStop(Math.max(0.15, Math.min(0.85, 0.42 + lx * 0.006)), pal.bodyM);
    bodyGrad.addColorStop(1, pal.bodyR);

    ctx.save();
    roundRect(ctx, bx, by, unitW, upperH, [16, 16, 2, 2]);
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // Specular architectural raking highlight
    const sheenX = bx + unitW * (0.28 + state.pointer.x * 0.44);
    const sheen = ctx.createLinearGradient(sheenX - 36, by, sheenX + 36, by);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.5, state.finish === 'obsidian' ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.34)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(bx, by, unitW, upperH);

    // Chamfer top highlight
    ctx.strokeStyle = pal.edge;
    ctx.lineWidth = 1.2;
    roundRect(ctx, bx + 0.6, by + 0.6, unitW - 1.2, unitH - 1.2, 16);
    ctx.stroke();
    ctx.restore();

    // Seam Line between Aluminum & Basalt
    ctx.beginPath();
    ctx.moveTo(bx + 2, by + upperH);
    ctx.lineTo(bx + unitW - 2, by + upperH);
    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // 7. Concentric Fibonacci Micro-Perforated Acoustic Grille
    const gCx = cx;
    const gCy = by + upperH * 0.52;
    const maxR = unitW * 0.37;
    const rings = 7;

    for (let rIdx = 1; rIdx <= rings; rIdx++) {
      const r = (rIdx / rings) * maxR;
      const count = rIdx * 10;
      const breathe = state.audioActive ? Math.sin(t * 0.006 - rIdx * 0.65) * (1.2 + energy * 2.4) : 0;

      for (let k = 0; k < count; k++) {
        const ang = (k / count) * Math.PI * 2 + rIdx * 0.12;
        const pxDot = gCx + Math.cos(ang) * (r + breathe);
        const pyDot = gCy + Math.sin(ang) * (r + breathe);
        const dotR = (1.35 + (1 - rIdx / rings) * 0.7) * (state.audioActive ? 1 + energy * 0.14 : 1);

        ctx.beginPath();
        ctx.arc(pxDot, pyDot, dotR, 0, Math.PI * 2);
        ctx.fillStyle = pal.grille;
        ctx.globalAlpha = 0.72;
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    // Inner Beryllium Acoustic Core Dot
    ctx.beginPath();
    ctx.arc(gCx, gCy, 5 + energy * 4, 0, Math.PI * 2);
    ctx.fillStyle = state.audioActive ? accent : pal.grille;
    ctx.fill();

    // 8. Top Tactile Signal-Vermilion Rotary Dial
    const dialW = 42;
    const dialH = 12;
    const dialX = cx + unitW * 0.22 - dialW / 2;
    const dialY = by - dialH + 2;

    const dialGrad = ctx.createLinearGradient(dialX, dialY, dialX + dialW, dialY);
    dialGrad.addColorStop(0, '#FF6842');
    dialGrad.addColorStop(0.55, accent);
    dialGrad.addColorStop(1, '#A92A0D');
    ctx.fillStyle = dialGrad;
    roundRect(ctx, dialX, dialY, dialW, dialH, [4, 4, 1, 1]);
    ctx.fill();

    // Knurled tick lines on dial
    ctx.strokeStyle = 'rgba(255,255,255,0.38)';
    ctx.lineWidth = 1;
    const offset = ((state.dialAngle * 8) % 6);
    for (let x = dialX + 4 + offset; x < dialX + dialW - 4; x += 6) {
      ctx.beginPath();
      ctx.moveTo(x, dialY + 2);
      ctx.lineTo(x, dialY + dialH - 2);
      ctx.stroke();
    }

    // Engraved subtle SŌN emblem on Basalt plinth
    ctx.font = '600 9px "JetBrains Mono", monospace';
    ctx.fillStyle = state.finish === 'travertine' ? 'rgba(40,34,26,0.55)' : 'rgba(244,241,234,0.42)';
    ctx.textAlign = 'center';
    ctx.fillText('SŌN · 01', cx, by + unitH - baseH * 0.45);

    // Subtle LED indicator on front corner
    ctx.beginPath();
    ctx.arc(bx + 20, by + 20, 2.6, 0, Math.PI * 2);
    ctx.fillStyle = state.audioActive ? accent : 'rgba(140,136,126,0.45)';
    ctx.fill();

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

function roundRect(ctx, x, y, w, h, r) {
  const radii = Array.isArray(r) ? r : [r, r, r, r];
  const [tl, tr, br, bl] = radii;
  ctx.beginPath();
  ctx.moveTo(x + tl, y);
  ctx.lineTo(x + w - tr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + tr);
  ctx.lineTo(x + w, y + h - br);
  ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
  ctx.lineTo(x + bl, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - bl);
  ctx.lineTo(x, y + tl);
  ctx.quadraticCurveTo(x, y, x + tl, y);
  ctx.closePath();
}

/* ==========================================================================
   02 / Real-Time Acoustic Calibration Visualizer Canvas
   ========================================================================== */
function setupAcousticCanvas() {
  const canvas = document.getElementById('acousticCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    const isDark = state.theme === 'dark';
    const lineCol = isDark ? 'rgba(242,239,233,0.09)' : 'rgba(20,20,19,0.09)';
    const textCol = isDark ? 'rgba(242,239,233,0.45)' : 'rgba(20,20,19,0.45)';
    const inkCol = isDark ? 'rgba(242,239,233,0.62)' : 'rgba(20,20,19,0.62)';
    const accent = isDark ? '#FF5026' : '#E8421B';

    // Swiss Grid
    const cols = 8;
    const rows = 5;
    ctx.strokeStyle = lineCol;
    ctx.lineWidth = 1;
    for (let i = 1; i < cols; i++) {
      const x = (w / cols) * i;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let j = 1; j < rows; j++) {
      const y = (h / rows) * j;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Frequency scale labels
    const labels = ['20 Hz', '80 Hz', '250 Hz', '1 kHz', '4 kHz', '12 kHz', '40 kHz'];
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillStyle = textCol;
    labels.forEach((lbl, idx) => {
      const x = ((idx + 0.5) / labels.length) * w;
      ctx.fillText(lbl, x - 16, h - 10);
    });

    const energy = state.audioActive ? 0.55 + audioEngine.getEnergy() * 1.4 : 0.25;
    const warmthFactor = (state.warmth - 50) / 50;
    const subFactor = (48 - state.subBass) / 26;
    const dispFactor = (state.dispersion - 90) / 270;
    const modeSpread = ROOM_MODES[state.roomMode].spread;
    const midY = h * 0.52;

    // Secondary standing wave harmonics
    for (let layer = 0; layer < 3; layer++) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const nx = x / w;
        const env = Math.sin(nx * Math.PI);
        const freq = 3 + layer * 2.2 + dispFactor * 3;
        const speed = 0.0014 + layer * 0.0005;
        const amp = (14 + energy * 34) * (1 - layer * 0.24) * modeSpread;
        const y = midY + Math.sin(nx * Math.PI * freq + t * speed + layer) * amp * env;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = layer === 0 ? inkCol : lineCol;
      ctx.lineWidth = layer === 0 ? 1.25 : 1;
      ctx.stroke();
    }

    // Primary Signal-Vermilion Parametric Frequency Response Curve
    ctx.beginPath();
    let peakX = w * 0.35;
    let peakY = midY;
    for (let x = 0; x <= w; x += 2) {
      const nx = x / w;
      // Sub-bass lift on left, warmth shelf mid-left, air extension right
      const subLift = Math.exp(-Math.pow((nx - 0.14) / 0.14, 2)) * subFactor * 36;
      const warmLift = Math.exp(-Math.pow((nx - 0.38) / 0.22, 2)) * warmthFactor * 34;
      const airLift = Math.exp(-Math.pow((nx - 0.78) / 0.2, 2)) * (dispFactor - 0.4) * 26;
      const ripple = Math.sin(nx * 24 - t * 0.0035) * (state.audioActive ? 6 + energy * 14 : 2.2) * Math.sin(nx * Math.PI);

      const y = midY - subLift - warmLift - airLift + ripple;
      if (y < peakY) {
        peakY = y;
        peakX = x;
      }
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Soft area fill under curve
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    const fillGrad = ctx.createLinearGradient(0, midY - 60, 0, h);
    fillGrad.addColorStop(0, isDark ? 'rgba(255,80,38,0.18)' : 'rgba(232,66,27,0.12)');
    fillGrad.addColorStop(1, 'rgba(232,66,27,0)');
    ctx.fillStyle = fillGrad;
    ctx.fill();

    // Peak Registration Marker
    ctx.beginPath();
    ctx.arc(peakX, peakY, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();

    ctx.beginPath();
    ctx.setLineDash([3, 3]);
    ctx.moveTo(peakX, peakY);
    ctx.lineTo(peakX, h - 24);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.setLineDash([]);

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* ==========================================================================
   04 / Interactive Spatial Room Wave Propagation Simulator
   ========================================================================== */
function setupRoomSimulator() {
  const canvas = document.getElementById('roomCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;

  const SPACE_PROFILES = {
    hannam: { pad: 34, reflect: 0.86, furniture: [{ x: 0.68, y: 0.66, w: 0.2, h: 0.14 }] },
    zurich: { pad: 44, reflect: 0.58, furniture: [{ x: 0.22, y: 0.64, w: 0.24, h: 0.16 }] },
    pavilion: { pad: 24, reflect: 0.72, furniture: [{ x: 0.45, y: 0.72, w: 0.26, h: 0.12 }] },
  };

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function updatePosFromEvent(e) {
    const rect = canvas.getBoundingClientRect();
    const profile = SPACE_PROFILES[state.roomSpace];
    const minX = (profile.pad + 20) / w;
    const maxX = 1 - minX;
    const minY = (profile.pad + 20) / h;
    const maxY = 1 - minY;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    state.speakerPos.x = Math.max(minX, Math.min(maxX, nx));
    state.speakerPos.y = Math.max(minY, Math.min(maxY, ny));

    const coordsEl = document.getElementById('roomCoords');
    const covEl = document.getElementById('roomCoverage');
    if (coordsEl) {
      coordsEl.textContent = `POS X: ${Math.round(state.speakerPos.x * 100)}% · Y: ${Math.round(state.speakerPos.y * 100)}%`;
    }
    if (covEl) {
      const distCenter = Math.hypot(state.speakerPos.x - 0.5, state.speakerPos.y - 0.46);
      const uniformity = Math.max(84.2, 98.6 - distCenter * 24).toFixed(1);
      covEl.textContent = `UNIFORMITY: ${uniformity}%`;
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    state.draggingSpeaker = true;
    canvas.setPointerCapture(e.pointerId);
    updatePosFromEvent(e);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!state.draggingSpeaker) return;
    updatePosFromEvent(e);
  });

  canvas.addEventListener('pointerup', () => {
    state.draggingSpeaker = false;
  });

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    const isDark = state.theme === 'dark';
    const profile = SPACE_PROFILES[state.roomSpace];
    const pad = profile.pad;
    const rx = pad;
    const ry = pad;
    const rw = w - pad * 2;
    const rh = h - pad * 2;
    const sx = state.speakerPos.x * w;
    const sy = state.speakerPos.y * h;
    const accent = isDark ? '#FF5026' : '#E8421B';

    // Architectural grid
    ctx.strokeStyle = isDark ? 'rgba(242,239,233,0.06)' : 'rgba(20,20,19,0.06)';
    ctx.lineWidth = 1;
    for (let x = rx; x <= rx + rw; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, ry);
      ctx.lineTo(x, ry + rh);
      ctx.stroke();
    }
    for (let y = ry; y <= ry + rh; y += 28) {
      ctx.beginPath();
      ctx.moveTo(rx, y);
      ctx.lineTo(rx + rw, y);
      ctx.stroke();
    }

    // Clip waves inside room walls
    ctx.save();
    ctx.beginPath();
    ctx.rect(rx, ry, rw, rh);
    ctx.clip();

    // Primary 360° Acoustic Wavefronts
    const waveCount = 7;
    const maxRadius = Math.hypot(rw, rh) * 0.85;
    for (let i = 0; i < waveCount; i++) {
      const p = ((t * 0.00028 + i / waveCount) % 1);
      const radius = p * maxRadius;
      const alpha = (1 - p) * 0.42;
      ctx.beginPath();
      ctx.arc(sx, sy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = isDark ? `rgba(255, 80, 38, ${alpha.toFixed(3)})` : `rgba(232, 66, 27, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    // Virtual mirrored wall reflections (top & left walls)
    const mirrors = [
      { x: sx, y: ry - (sy - ry) },
      { x: rx - (sx - rx), y: sy },
      { x: rx + rw + (rx + rw - sx), y: sy },
    ];
    mirrors.forEach((m) => {
      for (let i = 0; i < 3; i++) {
        const p = ((t * 0.00028 + i / 3 + 0.18) % 1);
        const r = p * maxRadius * 0.72;
        const alpha = (1 - p) * 0.16 * profile.reflect;
        ctx.beginPath();
        ctx.arc(m.x, m.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = isDark ? `rgba(242,239,233,${alpha.toFixed(3)})` : `rgba(20,20,19,${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    });

    // Minimalist architectural furniture footprint
    profile.furniture.forEach((f) => {
      ctx.fillStyle = isDark ? 'rgba(242,239,233,0.06)' : 'rgba(20,20,19,0.06)';
      ctx.strokeStyle = isDark ? 'rgba(242,239,233,0.2)' : 'rgba(20,20,19,0.2)';
      ctx.lineWidth = 1;
      roundRect(ctx, rx + f.x * rw, ry + f.y * rh, f.w * rw, f.h * rh, 6);
      ctx.fill();
      ctx.stroke();
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillStyle = isDark ? 'rgba(242,239,233,0.45)' : 'rgba(20,20,19,0.45)';
      ctx.fillText('LOUNGE', rx + f.x * rw + 10, ry + f.y * rh + 18);
    });

    ctx.restore();

    // Room architectural thick walls
    ctx.strokeStyle = isDark ? 'rgba(242,239,233,0.55)' : 'rgba(20,20,19,0.65)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(rx, ry, rw, rh);

    // Distance guide lines to walls
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = isDark ? 'rgba(242,239,233,0.22)' : 'rgba(20,20,19,0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rx, sy);
    ctx.lineTo(rx + rw, sy);
    ctx.moveTo(sx, ry);
    ctx.lineTo(sx, ry + rh);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draggable SŌN 01 Monolith Point
    ctx.beginPath();
    ctx.arc(sx, sy, 16, 0, Math.PI * 2);
    ctx.fillStyle = isDark ? 'rgba(255,80,38,0.16)' : 'rgba(232,66,27,0.14)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(sx, sy, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = '#FAF8F4';
    ctx.fill();

    ctx.font = '600 9.5px "JetBrains Mono", monospace';
    ctx.fillStyle = isDark ? '#F2EFE9' : '#141413';
    ctx.fillText('SŌN 01', sx + 14, sy - 10);

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* ==========================================================================
   UI Wiring & State Synchronization
   ========================================================================== */
function toggleAudio() {
  state.audioActive = !state.audioActive;
  if (state.audioActive) {
    audioEngine.start();
  } else {
    audioEngine.stop();
  }
  syncAudioUI();
}

function syncAudioUI() {
  const dict = I18N[state.lang];
  const headerBtn = document.getElementById('headerAudioToggle');
  const heroBtn = document.getElementById('heroPlayBtn');
  const deckBtn = document.getElementById('deckPlayToggle');
  const deckLabel = document.getElementById('deckPlayLabel');
  const synthLed = document.getElementById('synthLed');
  const synthStatus = document.getElementById('synthStatusText');

  if (headerBtn) {
    headerBtn.classList.toggle('is-playing', state.audioActive);
    headerBtn.setAttribute('aria-pressed', String(state.audioActive));
    headerBtn.querySelector('.audio-pill__label').textContent = state.audioActive ? dict.audio_on : dict.audio_off;
  }
  if (heroBtn) {
    heroBtn.querySelector('[data-i18n]').textContent = state.audioActive ? dict.hero_cta_audio_stop : dict.hero_cta_audio;
  }
  if (deckLabel) {
    deckLabel.textContent = state.audioActive ? dict.deck_play_stop : dict.deck_play_start;
  }
  if (deckBtn) {
    deckBtn.classList.toggle('is-active', state.audioActive);
  }
  if (synthLed) synthLed.classList.toggle('is-on', state.audioActive);
  if (synthStatus) synthStatus.textContent = state.audioActive ? 'ENGINE ACTIVE · HARMONIC LOCK' : 'ENGINE STANDBY';
}

function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.setAttribute('lang', lang);

  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  const langBtn = document.getElementById('langToggle');
  if (langBtn) langBtn.textContent = lang === 'ko' ? 'EN' : 'KR';

  // Update explode button text based on current state
  const explodeBtn = document.getElementById('explodeToggle');
  if (explodeBtn) {
    explodeBtn.querySelector('span').textContent = state.exploded ? dict.assemble_btn : dict.explode_btn;
  }

  renderAnatomyInspector();
  updateConfiguratorSummary();
  syncAudioUI();
}

function renderAnatomyInspector() {
  const layer = ANATOMY_LAYERS[state.activeLayer];
  document.getElementById('inspCode').textContent = layer.code;
  document.getElementById('inspTitle').textContent = layer.title[state.lang];
  document.getElementById('inspDesc').textContent = layer.desc[state.lang];

  const specsEl = document.getElementById('inspSpecs');
  specsEl.innerHTML = layer.specs
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
    .join('');

  document.querySelectorAll('.stack-layer').forEach((el) => {
    el.classList.toggle('is-selected', Number(el.dataset.layer) === state.activeLayer);
  });
  document.querySelectorAll('.layer-tab').forEach((el) => {
    el.classList.toggle('is-active', Number(el.dataset.layer) === state.activeLayer);
  });
}

function formatPrice(krw, usd) {
  if (state.lang === 'en') {
    return `$${usd.toLocaleString('en-US')}`;
  }
  return `₩${krw.toLocaleString('ko-KR')}`;
}

function updateConfiguratorSummary() {
  const ed = EDITIONS[state.finish];
  const mult = state.qty === 2 ? 2 * 0.95 : 1;
  const totalKrw = Math.round(ed.krw * mult);
  const totalUsd = Math.round(ed.usd * mult);

  document.getElementById('sumFinish').textContent = ed.name[state.lang];
  document.getElementById('sumSerial').textContent = ed.serial;
  document.getElementById('sumTotal').textContent = formatPrice(totalKrw, totalUsd);

  const heroFinishLabel = document.getElementById('heroFinishLabel');
  if (heroFinishLabel) heroFinishLabel.textContent = ed.code;

  // Sync price display on edition cards
  document.querySelectorAll('.edition-card').forEach((card) => {
    const key = card.dataset.edition;
    card.classList.toggle('is-selected', key === state.finish);
    const priceEl = card.querySelector('.edition-price');
    if (priceEl) {
      priceEl.textContent = formatPrice(Number(priceEl.dataset.krw), Number(priceEl.dataset.usd));
    }
  });

  // Sync hero finish swatches
  document.querySelectorAll('.swatch').forEach((sw) => {
    sw.classList.toggle('is-active', sw.dataset.finish === state.finish);
  });

  // Update modal summary line
  const modalSum = document.getElementById('modalSelectionSummary');
  if (modalSum) {
    modalSum.textContent = `${ed.code} · ${state.qty} ${state.qty === 1 ? 'UNIT' : 'UNITS'} · ${formatPrice(totalKrw, totalUsd)}`;
  }
}

function updateLiveClocks() {
  const now = new Date();
  const seoulEl = document.getElementById('clockSeoul');
  const zurichEl = document.getElementById('clockZurich');
  if (seoulEl) {
    seoulEl.textContent = `KST ${now.toLocaleTimeString('en-GB', { timeZone: 'Asia/Seoul', hour12: false })}`;
  }
  if (zurichEl) {
    zurichEl.textContent = `CET ${now.toLocaleTimeString('en-GB', { timeZone: 'Europe/Zurich', hour12: false })}`;
  }
}

/* ==========================================================================
   Bootstrap Everything on DOMContentLoaded
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll progress bar & IntersectionObserver reveal
  const progressBar = document.getElementById('scrollProgress');
  window.addEventListener(
    'scroll',
    () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      if (progressBar) progressBar.style.width = `${pct}%`;
    },
    { passive: true }
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // 2. Theme & Language Toggles
  document.getElementById('themeToggle')?.addEventListener('click', () => {
    document.documentElement.classList.add('theme-switching');
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => document.documentElement.classList.remove('theme-switching'));
    });
  });

  // Always smooth-scroll nav links even when hash is already active
  document.querySelectorAll('.site-nav a[href^="#"], .footer-links a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', link.getAttribute('href'));
      }
    });
  });

  document.getElementById('langToggle')?.addEventListener('click', () => {
    applyLanguage(state.lang === 'ko' ? 'en' : 'ko');
  });

  // 3. Audio Triggers
  document.getElementById('headerAudioToggle')?.addEventListener('click', toggleAudio);
  document.getElementById('heroPlayBtn')?.addEventListener('click', toggleAudio);
  document.getElementById('deckPlayToggle')?.addEventListener('click', toggleAudio);

  // 4. Hero Swatches + Editions Sync
  document.querySelectorAll('.swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.finish = btn.dataset.finish;
      updateConfiguratorSummary();
    });
  });

  document.querySelectorAll('.edition-card').forEach((card) => {
    card.addEventListener('click', () => {
      state.finish = card.dataset.edition;
      updateConfiguratorSummary();
    });
  });

  document.querySelectorAll('.pair-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.qty = Number(btn.dataset.qty);
      document.querySelectorAll('.pair-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      updateConfiguratorSummary();
    });
  });

  // 5. Calibration Deck Controls
  document.querySelectorAll('#chordGroup .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.chord = btn.dataset.chord;
      document.querySelectorAll('#chordGroup .seg-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      const peakMap = { dm9: 'PEAK 329.6 HZ', fmaj7: 'PEAK 392.0 HZ', pure432: 'PEAK 432.0 HZ' };
      document.getElementById('liveFreqReadout').textContent = peakMap[state.chord];
      if (state.audioActive) audioEngine.start();
    });
  });

  document.querySelectorAll('#roomModeGroup .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.roomMode = btn.dataset.room;
      document.querySelectorAll('#roomModeGroup .seg-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.getElementById('telRoom').textContent = state.roomMode.toUpperCase();
      document.getElementById('telRt60').textContent = ROOM_MODES[state.roomMode].rt60;
      audioEngine.updateParams();
    });
  });

  const sliderWarmth = document.getElementById('sliderWarmth');
  const sliderDispersion = document.getElementById('sliderDispersion');
  const sliderSub = document.getElementById('sliderSub');

  sliderWarmth?.addEventListener('input', () => {
    state.warmth = Number(sliderWarmth.value);
    const db = ((state.warmth - 50) / 10).toFixed(1);
    document.getElementById('valWarmth').textContent = `${db >= 0 ? '+' : ''}${db} dB`;
    audioEngine.updateParams();
  });

  sliderDispersion?.addEventListener('input', () => {
    state.dispersion = Number(sliderDispersion.value);
    document.getElementById('valDispersion').textContent = `${state.dispersion}°`;
    document.getElementById('telDisp').textContent = `${state.dispersion}°`;
    audioEngine.updateParams();
  });

  sliderSub?.addEventListener('input', () => {
    state.subBass = Number(sliderSub.value);
    document.getElementById('valSub').textContent = `${state.subBass} Hz`;
    document.getElementById('telSub').textContent = `${state.subBass} Hz`;
    audioEngine.updateParams();
  });

  // 6. Exploded Hardware Anatomy
  document.querySelectorAll('.stack-layer, .layer-tab').forEach((el) => {
    el.addEventListener('click', () => {
      state.activeLayer = Number(el.dataset.layer);
      renderAnatomyInspector();
    });
  });

  const explodeBtn = document.getElementById('explodeToggle');
  const explodedStack = document.getElementById('explodedStack');
  explodeBtn?.addEventListener('click', () => {
    state.exploded = !state.exploded;
    explodedStack?.classList.toggle('is-exploded', state.exploded);
    explodeBtn.setAttribute('aria-pressed', String(state.exploded));
    const dict = I18N[state.lang];
    explodeBtn.querySelector('span').textContent = state.exploded ? dict.assemble_btn : dict.explode_btn;
  });

  // 7. Room Simulator Preset Cards
  document.querySelectorAll('.space-card').forEach((card) => {
    card.addEventListener('click', () => {
      state.roomSpace = card.dataset.space;
      document.querySelectorAll('.space-card').forEach((c) => c.classList.toggle('is-active', c === card));
    });
  });

  // 8. Reservation Modal
  const modal = document.getElementById('reserveModal');
  const reserveForm = document.getElementById('reserveForm');
  const modalSuccess = document.getElementById('modalSuccess');

  function openModal() {
    updateConfiguratorSummary();
    reserveForm.hidden = false;
    modalSuccess.hidden = true;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal="reserve"]').forEach((btn) => {
    btn.addEventListener('click', openModal);
  });
  document.getElementById('closeModal')?.addEventListener('click', closeModal);
  document.getElementById('doneModal')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  reserveForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const lounge = document.getElementById('resLounge').value.slice(0, 2);
    const rnd = String(Math.floor(1000 + Math.random() * 9000));
    document.getElementById('issuedCode').textContent = `SON-01-${lounge}-${rnd}`;
    reserveForm.hidden = true;
    modalSuccess.hidden = false;
  });

  // 9. Initialize Visual Canvases & Live Clocks
  setupMonolithCanvas();
  setupAcousticCanvas();
  setupRoomSimulator();
  renderAnatomyInspector();
  updateConfiguratorSummary();
  updateLiveClocks();
  setInterval(updateLiveClocks, 1000);
});
