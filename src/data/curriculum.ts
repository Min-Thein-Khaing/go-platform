import { Lesson, Track } from '../types/curriculum';

export const GITHUB_REPO_URL = 'https://github.com/Min-Thein-Khaing/GO_Deep_Learning';
export const GITHUB_RAW_BASE =
  'https://raw.githubusercontent.com/Min-Thein-Khaing/GO_Deep_Learning/main';

export const TRACKS: Track[] = [
  {
    id: 'basic',
    badgeMy: 'အဆင့် ၁ • BASIC',
    titleMy: 'Go Basic (အခြေခံပိုင်း)',
    subtitleEn: 'Variables, Types, Slices, Maps, Pointers, Structs & Modules',
    descriptionMy:
      'Go programming ကို သုညကနေ စတင်လေ့လာသူများအတွက် Data Types, Control Flow, Functions, Pointers နဲ့ Module Layout များကို မြန်မာလို အခြေခံခိုင်မာအောင် သင်ကြားပေးမည့် အပိုင်းဖြစ်ပါတယ်။',
    accentColor: '#00ADD8',
  },
  {
    id: 'advance',
    badgeMy: 'အဆင့် ၂ • ADVANCE',
    titleMy: 'Go Advance (အဆင့်မြင့်ပိုင်း)',
    subtitleEn: 'net/http, Goroutines, Channels, Context, Worker Pool & Upload',
    descriptionMy:
      'Standard library net/http server များ၊ Go ရဲ့ အဓိကအားသာချက်ဖြစ်တဲ့ Goroutines, Channels, Context, Mutex, Worker Pool နှင့် File Upload Architecture များကို လေ့လာရပါမယ်။',
    accentColor: '#10B981',
  },
  {
    id: 'gin-db',
    badgeMy: 'အဆင့် ၃ • PRODUCTION API',
    titleMy: 'Go + Gin + PostgreSQL & MySQL',
    subtitleEn: 'Clean Architecture, JWT Auth, Middleware, GORM + psql & MySQL',
    descriptionMy:
      'Production-ready REST API များကို Gin Framework ဖြင့် တည်ဆောက်ပြီး JWT Authentication, Role Middleware, PostgreSQL (psql) နှင့် MySQL Database များချိတ်ဆက်အသုံးပြုပုံကို အသေးစိတ် လေ့လာရပါမယ်။',
    accentColor: '#F59E0B',
  },
];

export const LESSONS: Lesson[] = [
  // ================= TRACK 1: GO BASIC =================
  {
    id: 'basic-01-setup-vars',
    trackId: 'basic',
    order: 1,
    titleMy: 'Go Setup, Variables နှင့် Basic Types',
    subtitleEn: '1.Go-deep-type-learning (01–08)',
    durationMin: 15,
    repoFolder: '1.Go-deep-type-learning',
    entryFile: '1.Go-deep-type-learning/04.var_and_var_short/main.go',
    relatedFiles: [
      '1.Go-deep-type-learning/01.setup_first_programming/main.go',
      '1.Go-deep-type-learning/02.variable and Type/main.go',
      '1.Go-deep-type-learning/04.var_and_var_short/main.go',
      '1.Go-deep-type-learning/05.basic_types_string/main.go',
      '1.Go-deep-type-learning/06.basic_types_int/main.go',
      '1.Go-deep-type-learning/07.basic_types_boolean/main.go',
      '1.Go-deep-type-learning/08.constants/main.go',
    ],
    runnable: true,
    summaryMy:
      'Go program တစ်ခုရဲ့ အခြေခံအကျဆုံး package main, func main() ဖွဲ့စည်းပုံနှင့် var vs := (short variable declaration) အသုံးပြုပုံကို လေ့လာပါမယ်။',
    sectionsMy: [
      {
        heading: '၁။ Package နှင့် Entry Point',
        body: 'Go program တိုင်းဟာ package တစ်ခုခုထဲမှာ ရှိရပါတယ်။ Run နိုင်တဲ့ program (executable) ဖြစ်ဖို့ package main နဲ့ func main() မဖြစ်မနေ ပါရပါမယ်။',
      },
      {
        heading: '၂။ var နှင့် := (Short Declaration) ကွာခြားချက်',
        body: 'var name string = "Mg Mg" ဆိုတာက type ကို အတိအလင်းကြေညာတာဖြစ်ပြီး function အပြင် (package level) မှာပါ သုံးနိုင်ပါတယ်။ name := "Mg Mg" ကတော့ Go compiler ကနေ type ကို အလိုအလျောက် ခန့်မှန်းပေးပြီး function အတွင်းမှာပဲ သုံးနိုင်ပါတယ်။',
      },
      {
        heading: '၃။ Basic Types & Constants',
        body: 'string, int, bool စတဲ့ basic types တွေအပြင် တန်ဖိုးမပြောင်းလဲစေချင်တဲ့အခါ const keyword ကို အသုံးပြုပါတယ်။ Go မှာ variable တစ်ခုကြေညာပြီး မသုံးရင် compile error တက်တာကြောင့် code သန့်ရှင်းမှုကို အမြဲထိန်းပေးပါတယ်။',
      },
    ],
    keyTakeawaysMy: [
      'Function အတွင်းမှာ := (short declaration) ကို အများဆုံးသုံးပါတယ်။',
      'Package-level variable များအတွက် var keyword ကို သုံးရပါမယ်။',
      'တန်ဖိုးမပြောင်းလဲတဲ့ configuration များအတွက် const ကို သုံးပါ။',
    ],
    quiz: {
      questionMy: 'Function အပြင်ဘက် (Package level) မှာ Variable ကြေညာချင်ရင် ဘယ် syntax ကို သုံးရမလဲ?',
      optionsMy: [
        'name := "Go"',
        'var name string = "Go"',
        'let name = "Go"',
        'const := "Go"',
      ],
      correctIndex: 1,
      explanationMy: 'Short declaration (:=) ကို function အတွင်းမှာသာ သုံးနိုင်ပြီး package level မှာ var keyword ကို မဖြစ်မနေ သုံးရပါတယ်။',
    },
  },
  {
    id: 'basic-02-control-flow',
    trackId: 'basic',
    order: 2,
    titleMy: 'Control Flow: if/else, for loop နှင့် switch',
    subtitleEn: '1.Go-deep-type-learning (09–12)',
    durationMin: 15,
    repoFolder: '1.Go-deep-type-learning',
    entryFile: '1.Go-deep-type-learning/10.if_and_shortstate/main.go',
    relatedFiles: [
      '1.Go-deep-type-learning/09.if_and_else/main.go',
      '1.Go-deep-type-learning/10.if_and_shortstate/main.go',
      '1.Go-deep-type-learning/11.for_class_looping/main.go',
      '1.Go-deep-type-learning/12.switch_looping/main.go',
    ],
    runnable: true,
    summaryMy:
      'Go မှာ while loop မရှိဘဲ for တစ်မျိုးတည်းနဲ့ loop ပုံစံအားလုံးကို ဘယ်လိုရေးသလဲ၊ if short statement နဲ့ switch ရဲ့ အားသာချက်တွေကို လေ့လာပါမယ်။',
    sectionsMy: [
      {
        heading: '၁။ if with Short Statement',
        body: 'if err := doSomething(); err != nil { ... } ပုံစံဟာ Go ရဲ့ အထင်ရှားဆုံး idiom ဖြစ်ပါတယ်။ Variable (err) ရဲ့ scope ကို if/else block အတွင်းမှာပဲ ကန့်သတ်ပေးထားပါတယ်။',
      },
      {
        heading: '၂။ for Loop တစ်မျိုးတည်းသာ ရှိခြင်း',
        body: 'Go မှာ while သို့မဟုတ် do-while မရှိပါဘူး။ Classic for (i := 0; i < 5; i++), while-style (for count < 5), နဲ့ infinite loop (for {}) အားလုံးကို for နဲ့ပဲ ရေးပါတယ်။',
      },
      {
        heading: '၃။ switch (break မလိုအပ်ခြင်း)',
        body: 'C/Java တို့လို case တစ်ခုပြီးတိုင်း break ရေးစရာမလိုဘဲ Go ရဲ့ switch က case တစ်ခုကိုက်ညီတာနဲ့ အလိုအလျောက် ရပ်ပေးပါတယ်။',
      },
    ],
    keyTakeawaysMy: [
      'if condition မှာ parentheses () ထည့်စရာမလိုပါ။',
      'for ဟာ Go ရဲ့ တစ်ခုတည်းသော looping keyword ဖြစ်ပါတယ်။',
      'switch case တွေမှာ default အနေနဲ့ fallthrough မဖြစ်ပါဘူး။',
    ],
    quiz: {
      questionMy: 'Go မှာ while loop ပုံစံ ရေးချင်ရင် ဘယ် keyword ကို သုံးရမလဲ?',
      optionsMy: ['while', 'loop', 'for', 'repeat'],
      correctIndex: 2,
      explanationMy: 'Go မှာ while keyword မရှိပါဘူး။ for condition { ... } ပုံစံနဲ့ while loop အတိုင်း အသုံးပြုနိုင်ပါတယ်။',
    },
  },
  {
    id: 'basic-03-slices-maps',
    trackId: 'basic',
    order: 3,
    titleMy: 'Arrays, Slices (len/cap) နှင့် Maps (value, ok)',
    subtitleEn: '1.Go-deep-type-learning (13–18)',
    durationMin: 20,
    repoFolder: '1.Go-deep-type-learning',
    entryFile: '1.Go-deep-type-learning/15.length_and_capacity_slice/main.go',
    relatedFiles: [
      '1.Go-deep-type-learning/13.arrays/main.go',
      '1.Go-deep-type-learning/14.slice/main.go',
      '1.Go-deep-type-learning/15.length_and_capacity_slice/main.go',
      '1.Go-deep-type-learning/16.for_range_over_slice/main.go',
      '1.Go-deep-type-learning/17.Map/main.go',
      '1.Go-deep-type-learning/18.read_value_ok/main.go',
    ],
    runnable: true,
    summaryMy:
      'Fixed-size Array နဲ့ Dynamic Slice ကွာခြားချက်၊ len() vs cap() အလုပ်လုပ်ပုံ၊ Map ထဲက key ရှိမရှိ စစ်တဲ့ comma-ok idiom တို့ကို နားလည်အောင် သင်ယူပါမယ်။',
    sectionsMy: [
      {
        heading: '၁။ Array vs Slice',
        body: 'Array ([3]int) က size အသေဖြစ်ပြီး Slice ([]int) ကတော့ append() နဲ့ အရွယ်အစား တိုးချဲ့နိုင်တဲ့ dynamic view ဖြစ်ပါတယ်။ လက်တွေ့ project တွေမှာ Slice ကို ၉၉% အသုံးပြုပါတယ်။',
      },
      {
        heading: '၂။ Length (len) နှင့် Capacity (cap)',
        body: 'len(s) က လက်ရှိ slice ထဲမှာရှိတဲ့ element အရေအတွက်ဖြစ်ပြီး cap(s) က နောက်ခံ underlying array မှာ ဆံ့နိုင်တဲ့ အများဆုံးပမာဏဖြစ်ပါတယ်။ Capacity ပြည့်သွားရင် Go က memory အသစ် ၂ ဆတိုးပြီး ခွဲပေးပါတယ်။',
      },
      {
        heading: '၃။ Map နှင့် Comma-ok Idiom',
        body: 'Map ထဲမှာ key မရှိရင် zero value ပြန်ပေးတတ်ပါတယ်။ Key တကယ်ရှိမရှိ သေချာစစ်ဖို့ val, ok := m["key"] ပုံစံကို အမြဲသုံးသင့်ပါတယ်။',
      },
    ],
    keyTakeawaysMy: [
      'Slice ကို make([]int, 0, 10) နဲ့ capacity ကြိုသတ်မှတ်ရင် performance ပိုကောင်းပါတယ်။',
      'for idx, val := range slice နဲ့ slice/map တွေကို iterate လုပ်နိုင်ပါတယ်။',
      'Map key စစ်ဆေးရာမှာ value, ok := myMap[k] pattern ကို အသုံးပြုပါ။',
    ],
    quiz: {
      questionMy: 'Slice တစ်ခုရဲ့ cap(s) ဆိုတာ ဘာကို ဖော်ပြတာလဲ?',
      optionsMy: [
        'လက်ရှိ element အရေအတွက်',
        'Underlying array မှာ ထပ်မခွဲဘဲ ဆံ့နိုင်တဲ့ အများဆုံး element အရေအတွက်',
        'Slice ရဲ့ byte size',
        'Map ရဲ့ key အရေအတွက်',
      ],
      correctIndex: 1,
      explanationMy: 'len(s) က လက်ရှိ element အရေအတွက်ဖြစ်ပြီး cap(s) က underlying array ရဲ့ capacity ဖြစ်ပါတယ်။',
    },
  },
  {
    id: 'basic-04-functions-errors',
    trackId: 'basic',
    order: 4,
    titleMy: 'Functions, Error Return Pattern နှင့် defer',
    subtitleEn: '1.Go-deep-type-learning (19–23)',
    durationMin: 18,
    repoFolder: '1.Go-deep-type-learning',
    entryFile: '1.Go-deep-type-learning/22.error_return_pattern/main.go',
    relatedFiles: [
      '1.Go-deep-type-learning/19.functions_in_go/main.go',
      '1.Go-deep-type-learning/20.Name_return_value/main.go',
      '1.Go-deep-type-learning/21.Variadic Function/main.go',
      '1.Go-deep-type-learning/22.error_return_pattern/main.go',
      '1.Go-deep-type-learning/23.defer_basics/main.go',
    ],
    runnable: true,
    summaryMy:
      'Go မှာ try/catch မသုံးဘဲ Multiple return value (result, error) နဲ့ Error handling လုပ်ပုံနှင့် Resource cleanup အတွက် defer ကို ဘယ်လိုသုံးလဲ လေ့လာပါမယ်။',
    sectionsMy: [
      {
        heading: '၁။ Idiomatic Error Return Pattern',
        body: 'Go function တွေဟာ တန်ဖိုးတစ်ခုထက်ပိုပြီး return ပြန်နိုင်ပါတယ်။ (T, error) ပုံစံနဲ့ error ကို နောက်ဆုံး return value အဖြစ် ထားပြီး caller ဘက်က if err != nil နဲ့ ချက်ချင်းစစ်ဆေးပါတယ်။',
      },
      {
        heading: '၂။ Variadic Functions',
        body: 'func sum(nums ...int) လို parameter အရေအတွက် အတိအကျမသိတဲ့ function တွေကို ... (ellipsis) သုံးပြီး ရေးသားနိုင်ပါတယ်။',
      },
      {
        heading: '၃။ defer Statement',
        body: 'defer ရှေ့မှာရေးထားတဲ့ statement ဟာ လက်ရှိ function ပြီးဆုံးခါနီး (return မပြန်ခင်) မှာမှ execute ဖြစ်ပါတယ်။ Database connection ပိတ်တာ၊ file close လုပ်တာ၊ mutex unlock လုပ်တာတွေအတွက် မရှိမဖြစ်ပါ။',
      },
    ],
    keyTakeawaysMy: [
      'Go မှာ exception throw မလုပ်ဘဲ error ကို value တစ်ခုအနေနဲ့ return ပြန်ပါတယ်။',
      'defer များစွာရှိရင် LIFO (Last-In, First-Out) အစဉ်အတိုင်း အလုပ်လုပ်ပါတယ်။',
    ],
    quiz: {
      questionMy: 'Function တစ်ခုထဲမှာ defer statement (၂) ခု ဆင့်ရေးထားရင် ဘယ်တစ်ခု အရင် execute ဖြစ်မလဲ?',
      optionsMy: [
        'ပထမဆုံး ရေးထားတဲ့ defer',
        'နောက်ဆုံး ရေးထားတဲ့ defer (LIFO)',
        '၂ ခုလုံး တစ်ပြိုင်နက်',
        'Compile error တက်မယ်',
      ],
      correctIndex: 1,
      explanationMy: 'defer တွေဟာ stack (LIFO - Last-In, First-Out) ပုံစံနဲ့ သိမ်းဆည်းခံရတာကြောင့် နောက်ဆုံး defer က အရင်ဆုံး အလုပ်လုပ်ပါတယ်။',
    },
  },
  {
    id: 'basic-05-pointers-structs',
    trackId: 'basic',
    order: 5,
    titleMy: 'Pointers, Structs နှင့် Value vs Pointer Receiver',
    subtitleEn: '1.Go-deep-type-learning (24–27)',
    durationMin: 22,
    repoFolder: '1.Go-deep-type-learning',
    entryFile: '1.Go-deep-type-learning/27.method_pointer_receiver/main.go',
    relatedFiles: [
      '1.Go-deep-type-learning/24.pointers/main.go',
      '1.Go-deep-type-learning/25.structs/main.go',
      '1.Go-deep-type-learning/26.method_var_receiver/main.go',
      '1.Go-deep-type-learning/27.method_pointer_receiver/main.go',
    ],
    runnable: true,
    summaryMy:
      'Memory address (&) နဲ့ Dereference (*) pointer အခြေခံ၊ Struct ဖွဲ့စည်းပုံနှင့် Struct method တွေမှာ Value receiver vs Pointer receiver ဘယ်အချိန်သုံးရမလဲ ခွဲခြားသင်ယူပါမယ်။',
    sectionsMy: [
      {
        heading: '၁။ Pointers (& နှင့် *)',
        body: '&x ဆိုတာ variable x ရဲ့ memory address ကို ယူတာဖြစ်ပြီး *p ကတော့ အဲဒီ address ထဲက တန်ဖိုးကို ဖတ်တာ/ပြင်တာ ဖြစ်ပါတယ်။ Go မှာ pointer arithmetic (p++) ခွင့်မပြုလို့ memory safe ဖြစ်ပါတယ်။',
      },
      {
        heading: '၂။ Structs',
        body: 'Go မှာ Class မရှိပါဘူး။ Data fields တွေကို Struct နဲ့ စုစည်းပြီး Struct tag (ဥပမာ `json:"name"`) တွေနဲ့ API/Database mapping လုပ်ပါတယ်။',
      },
      {
        heading: '၃။ Value Receiver vs Pointer Receiver',
        body: 'func (u User) Read() (Value receiver) က Struct ရဲ့ copy ကိုသာ ရလို့ မူရင်း data ကို မပြင်နိုင်ပါ။ func (u *User) Update() (Pointer receiver) ကတော့ မူရင်း Struct ကို တိုက်ရိုက်ပြင်ဆင်နိုင်ပြီး memory copy မလုပ်ရလို့ ပိုမြန်ပါတယ်။',
      },
    ],
    keyTakeawaysMy: [
      'Struct field တန်ဖိုးကို ပြင်ချင်ရင် Pointer Receiver (*Struct) ကို မဖြစ်မနေ သုံးပါ။',
      'Struct ကြီးရင် copy မကူးရအောင် Read-only method မှာတောင် Pointer receiver သုံးလေ့ရှိပါတယ်။',
    ],
    quiz: {
      questionMy: 'Method တစ်ခုက Struct ရဲ့ မူရင်း field တန်ဖိုးကို ပြောင်းလဲချင်ရင် ဘယ် receiver ကို သုံးရမလဲ?',
      optionsMy: [
        'Value Receiver (u User)',
        'Pointer Receiver (u *User)',
        'Interface Receiver',
        'Static Receiver',
      ],
      correctIndex: 1,
      explanationMy: 'Pointer receiver (u *User) ကိုသုံးမှသာ မူရင်း struct memory address ထဲက field တန်ဖိုးကို တိုက်ရိုက်ပြင်ဆင်နိုင်မှာ ဖြစ်ပါတယ်။',
    },
  },
  {
    id: 'basic-06-modules-layout',
    trackId: 'basic',
    order: 6,
    titleMy: 'Go Modules နှင့် Standard Project Layout (cmd/internal)',
    subtitleEn: '2.golang_modules',
    durationMin: 15,
    repoFolder: '2.golang_modules',
    entryFile: '2.golang_modules/cmd/app/main.go',
    relatedFiles: [
      '2.golang_modules/go.mod',
      '2.golang_modules/cmd/app/main.go',
      '2.golang_modules/internal/greet/greet.go',
    ],
    runnable: false,
    sampleOutput: `Hello from internal/greet package!\nGo Modules layout works cleanly.`,
    summaryMy:
      'Real-world Go project တွေမှာ code တွေကို file တစ်ခုတည်းမှာ မရေးဘဲ go.mod, cmd/app/, internal/ package တွေနဲ့ ဘယ်လိုစနစ်တကျ ခွဲထုတ်သလဲ လေ့လာပါမယ်။',
    sectionsMy: [
      {
        heading: '၁။ go.mod ၏ အခန်းကဏ္ဍ',
        body: 'go mod init module_name နဲ့ project ရဲ့ root module path ကို သတ်မှတ်ပါတယ်။ ပြင်ပ library တွေ (ဥပမာ gin, gorm) သွင်းတဲ့အခါ go.mod ထဲမှာ dependency အဖြစ် မှတ်တမ်းတင်ပေးပါတယ်။',
      },
      {
        heading: '၂။ cmd/ နှင့် internal/ Directory Convention',
        body: 'cmd/app/main.go က application စတင်ရာ entry point ဖြစ်ပါတယ်။ internal/ folder ထဲက package တွေကိုတော့ ဒီ module အတွင်းကပဲ import လုပ်ခွင့်ရှိပြီး ပြင်ပ repo တွေက ခိုးသုံးလို့မရအောင် Go compiler ကိုယ်တိုင်က ကာကွယ်ပေးထားပါတယ်။',
      },
      {
        heading: '၃။ Exported vs Unexported Identifiers',
        body: 'Function သို့မဟုတ် Struct နာမည်ကို စာလုံးအကြီး (Capital letter - ဥပမာ greet.SayHello) နဲ့စမှ အခြား package က ခေါ်သုံးနိုင်ပါတယ်။ စာလုံးအသေးဆိုရင် package အတွင်းမှာပဲ သုံးနိုင်ပါတယ်။',
      },
    ],
    keyTakeawaysMy: [
      'internal/ directory ဟာ Go compiler level encapsulation ဖြစ်ပါတယ်။',
      'Public function/struct တွေကို PascalCase (စာလုံးအကြီး) နဲ့ စရေးရပါတယ်။',
    ],
    architectureFlow: [
      { label: 'cmd/app/main.go', sublabelMy: 'Program စတင်ရာ Entry Point', accent: 'cyan' },
      { label: 'internal/greet', sublabelMy: 'Private Business Package', accent: 'emerald' },
      { label: 'go.mod', sublabelMy: 'Module & Dependency မှတ်တမ်း', accent: 'amber' },
    ],
    quiz: {
      questionMy: 'internal/greet package ထဲက function တစ်ခုကို cmd/app/main.go ကနေ ခေါ်သုံးနိုင်ဖို့ ဘာလိုအပ်သလဲ?',
      optionsMy: [
        'public keyword ထည့်ရမယ်',
        'Function နာမည်ကို စာလုံးအကြီး (Capital letter) နဲ့ စရေးရမယ်',
        'export keyword ထည့်ရမယ်',
        'file နာမည်ကို public.go လို့ပေးရမယ်',
      ],
      correctIndex: 1,
      explanationMy: 'Go မှာ package အပြင်ဘက်ကနေ ခေါ်သုံးနိုင်ဖို့ (Exported) identifier နာမည်ကို စာလုံးအကြီးနဲ့ စရေးရပါတယ်။',
    },
  },

  // ================= TRACK 2: GO ADVANCE =================
  {
    id: 'adv-01-net-http',
    trackId: 'advance',
    order: 7,
    titleMy: 'Standard Library net/http နှင့် JSON Encode/Decode',
    subtitleEn: '3.golang_http_net (01–08)',
    durationMin: 22,
    repoFolder: '3.golang_http_net',
    entryFile: '3.golang_http_net/04.json_decoded_decode_details/main.go',
    relatedFiles: [
      '3.golang_http_net/01.basic_http/main.go',
      '3.golang_http_net/02.http_multiple_routes/main.go',
      '3.golang_http_net/03.json_encoded_encode_details/main.go',
      '3.golang_http_net/04.json_decoded_decode_details/main.go',
      '3.golang_http_net/07.json_unmarshal_intro_struct/main.go',
      '3.golang_http_net/08.external_api/main.go',
    ],
    runnable: false,
    sampleOutput: `Server running on http://localhost:8080\nPOST /decode -> 200 OK {"status":"decoded","user":"Min Thein Khaing"}`,
    summaryMy:
      'Gin လို Framework တွေမသုံးခင် Go ရဲ့ built-in net/http package နဲ့ Web Server တည်ဆောက်ပုံ၊ JSON Encoding/Decoding နဲ့ External API ခေါ်ယူပုံတို့ကို နားလည်အောင် လေ့လာပါမယ်။',
    sectionsMy: [
      {
        heading: '၁။ http.HandlerFunc နှင့် ServeMux',
        body: 'Go standard library မှာတင် production-grade HTTP server ပါပြီးသားဖြစ်ပါတယ်။ http.HandleFunc("/route", handler) နဲ့ route တွေသတ်မှတ်ပြီး http.ListenAndServe(":8080", nil) နဲ့ run နိုင်ပါတယ်။',
      },
      {
        heading: '၂။ JSON Encode / Decode vs Marshal / Unmarshal',
        body: 'HTTP Request Body (io.Reader) ကနေ တိုက်ရိုက်ဖတ်မယ်ဆိုရင် json.NewDecoder(r.Body).Decode(&data) က memory သက်သာပြီး, []byte slice ရှိပြီးသားဆိုရင် json.Unmarshal ကို သုံးပါတယ်။',
      },
      {
        heading: '၃။ External API ခေါ်ယူခြင်း',
        body: 'http.Client{Timeout: 10 * time.Second} ကိုသုံးပြီး ပြင်ပ API တွေကို GET/POST request လှမ်းပို့နိုင်ပါတယ်။ Response body ကို defer resp.Body.Close() အမြဲလုပ်ပေးဖို့ မမေ့ပါနဲ့။',
      },
    ],
    keyTakeawaysMy: [
      'Standard net/http ကို နားလည်မှ Gin Framework ရဲ့ Context နဲ့ Middleware တွေကို ပိုနားလည်ပါမယ်။',
      'HTTP Client သုံးတိုင်း Timeout သတ်မှတ်ခြင်းနဲ့ resp.Body.Close() လုပ်ခြင်းဟာ မဖြစ်မနေ လိုအပ်ပါတယ်။',
    ],
    quiz: {
      questionMy: 'HTTP Response Body ကို ဖတ်ပြီးတဲ့အခါ memory/connection leak မဖြစ်အောင် ဘာလုပ်ပေးရမလဲ?',
      optionsMy: [
        'defer resp.Body.Close()',
        'resp.Body.Delete()',
        'http.Stop()',
        'runtime.GC()',
      ],
      correctIndex: 0,
      explanationMy: 'TCP connection တွေ ပွင့်ကျန်မနေစေဖို့ resp.Body ကို defer resp.Body.Close() နဲ့ အမြဲပိတ်ပေးရပါတယ်။',
    },
  },
  {
    id: 'adv-02-goroutine-waitgroup',
    trackId: 'advance',
    order: 8,
    titleMy: 'Goroutines နှင့် sync.WaitGroup',
    subtitleEn: '9.go-concurrency (01–02)',
    durationMin: 20,
    repoFolder: '9.go-concurrency',
    entryFile: '9.go-concurrency/02.goSyncWaitGroup/main.go',
    relatedFiles: [
      '9.go-concurrency/01.goroutine/main.go',
      '9.go-concurrency/02.goSyncWaitGroup/main.go',
    ],
    runnable: true,
    summaryMy:
      'Go ရဲ့ နာမည်ကြီး Concurrency model ဖြစ်တဲ့ lightweight Goroutine တွေနဲ့ Goroutine တွေအားလုံးပြီးတဲ့အထိ စောင့်ပေးတဲ့ sync.WaitGroup အသုံးပြုပုံကို လေ့လာပါမယ်။',
    sectionsMy: [
      {
        heading: '၁။ Goroutine ဆိုတာ ဘာလဲ?',
        body: 'Function ခေါ်တဲ့အရှေ့မှာ go keyword ထည့်လိုက်ရုံနဲ့ (ဥပမာ go sendEmail()) အဲဒီ function ဟာ background thread (lightweight goroutine) အနေနဲ့ တစ်ပြိုင်နက် run သွားပါတယ်။ OS thread တစ်ခုထက် memory အဆများစွာ (2KB ဝန်းကျင်သာ) သက်သာပါတယ်။',
      },
      {
        heading: '၂။ ဘာကြောင့် sync.WaitGroup လိုအပ်သလဲ?',
        body: 'main() function ဟာ goroutine တွေ ပြီးတဲ့အထိ မစောင့်ဘဲ exit ဖြစ်သွားတတ်ပါတယ်။ ဒါကြောင့် wg.Add(1) နဲ့ အရေအတွက်မှတ်၊ goroutine ထဲမှာ defer wg.Done() ခေါ်ပြီး main မှာ wg.Wait() နဲ့ စောင့်ပေးရပါတယ်။',
      },
    ],
    keyTakeawaysMy: [
      'wg.Add(1) ကို go func() မစခင် အပြင်မှာပဲ ခေါ်ရပါမယ်။',
      'WaitGroup ကို function ထဲပို့ရင် pointer (*sync.WaitGroup) အနေနဲ့ ပို့ရပါမယ်။',
    ],
    architectureFlow: [
      { label: 'wg.Add(n)', sublabelMy: 'Goroutine အရေအတွက် မှတ်သား', accent: 'cyan' },
      { label: 'go worker(&wg)', sublabelMy: 'Concurrent Execution', accent: 'emerald' },
      { label: 'defer wg.Done()', sublabelMy: 'ပြီးဆုံးကြောင်း အသိပေး', accent: 'amber' },
      { label: 'wg.Wait()', sublabelMy: 'အားလုံးပြီးမှ ဆက်သွား', accent: 'cyan' },
    ],
    quiz: {
      questionMy: 'sync.WaitGroup ကို အခြား function ထဲ parameter အဖြစ် ပို့တဲ့အခါ ဘယ်လိုပို့သင့်သလဲ?',
      optionsMy: [
        'Value (wg sync.WaitGroup)',
        'Pointer (wg *sync.WaitGroup)',
        'String',
        'Interface',
      ],
      correctIndex: 1,
      explanationMy: 'Value အနေနဲ့ပို့ရင် WaitGroup ရဲ့ copy ဖြစ်သွားပြီး Done() ခေါ်လည်း မူရင်း Wait() က သိမှာမဟုတ်ပါဘူး။ ဒါကြောင့် *sync.WaitGroup pointer နဲ့ ပို့ရပါတယ်။',
    },
  },
  {
    id: 'adv-03-channels-context',
    trackId: 'advance',
    order: 9,
    titleMy: 'Channels, Select Statement နှင့် Context',
    subtitleEn: '9.go-concurrency (03–06)',
    durationMin: 25,
    repoFolder: '9.go-concurrency',
    entryFile: '9.go-concurrency/06.Context/main.go',
    relatedFiles: [
      '9.go-concurrency/03.channel/main.go',
      '9.go-concurrency/04.buffer_channel/main.go',
      '9.go-concurrency/05.select/main.go',
      '9.go-concurrency/06.Context/main.go',
    ],
    runnable: true,
    summaryMy:
      'Goroutine တွေအကြား data အပေးအယူလုပ်တဲ့ Unbuffered/Buffered Channel, Multiple channel တွေကို စောင့်ကြည့်တဲ့ select နဲ့ Timeout/Cancellation အတွက် context.Context ကို လေ့လာပါမယ်။',
    sectionsMy: [
      {
        heading: '၁။ Unbuffered vs Buffered Channel',
        body: 'make(chan int) (Unbuffered) မှာ ပို့တဲ့သူနဲ့ လက်ခံတဲ့သူ နှစ်ဖက်လုံး အဆင်သင့်ဖြစ်မှ data ကူးပါတယ်။ make(chan int, 5) (Buffered) ကတော့ queue ထဲမှာ ၅ ခုအထိ ကြိုထည့်ထားနိုင်လို့ ချက်ချင်း block မဖြစ်ပါဘူး။',
      },
      {
        heading: '၂။ select Statement',
        body: 'Channel များစွာထဲက ဘယ် channel က data အရင်ဝင်လာမလဲဆိုတာကို switch ပုံစံနဲ့ စောင့်ဖမ်းပြီး handle လုပ်နိုင်ပါတယ်။',
      },
      {
        heading: '၃။ context.Context (Cancellation & Timeout)',
        body: 'HTTP Request သို့မဟုတ် Database Query တစ်ခု အချိန်ကြာလွန်းရင် context.WithTimeout ဖြင့် အလိုအလျောက် cancel လုပ်နိုင်ပါတယ်။ Gin နဲ့ GORM project တွေမှာ `ctx` ကို layer တိုင်းမှာ လက်ဆင့်ကမ်းသုံးကြပါတယ်။',
      },
    ],
    keyTakeawaysMy: [
      'Don’t communicate by sharing memory; share memory by communicating (Channel သုံးပါ)။',
      'context.WithTimeout သုံးပြီးတိုင်း defer cancel() ခေါ်ပေးရပါမယ်။',
    ],
    quiz: {
      questionMy: 'Database query တစ်ခုကို ၅ စက္ကန့်ထက်ပိုကြာရင် အလိုအလျောက် ရပ်တန့်စေချင်ရင် ဘာကိုသုံးရမလဲ?',
      optionsMy: [
        'context.WithTimeout',
        'sync.Once',
        'defer close()',
        'make(chan int)',
      ],
      correctIndex: 0,
      explanationMy: 'context.WithTimeout(parentCtx, 5*time.Second) ကိုသုံးပြီး query ထဲ ctx ပို့ထားခြင်းဖြင့် ၅ စက္ကန့်ကျော်ရင် cancel ဖြစ်သွားပါမယ်။',
    },
  },
  {
    id: 'adv-04-worker-pool-mutex',
    trackId: 'advance',
    order: 10,
    titleMy: 'Mutex, Worker Pool, errgroup နှင့် Rate Limiting',
    subtitleEn: '9.go-concurrency (07–11)',
    durationMin: 25,
    repoFolder: '9.go-concurrency',
    entryFile: '9.go-concurrency/09.worker_pool/main.go',
    relatedFiles: [
      '9.go-concurrency/07.sync_once/main.go',
      '9.go-concurrency/08.mutex_and_race/main.go',
      '9.go-concurrency/09.worker_pool/main.go',
      '9.go-concurrency/10.errgroup/main.go',
      '9.go-concurrency/11.rate_limiting/main.go',
    ],
    runnable: true,
    summaryMy:
      'Production system တွေမှာ မရှိမဖြစ်သုံးရတဲ့ Race condition ကာကွယ်ခြင်း (sync.Mutex), Worker Pool Pattern, errgroup နဲ့ Rate Limiting တည်ဆောက်ပုံတို့ကို လေ့လာပါမယ်။',
    sectionsMy: [
      {
        heading: '၁။ sync.Mutex နှင့် Race Condition',
        body: 'Goroutine များစွာက shared variable တစ်ခုတည်းကို တစ်ပြိုင်နက် ဝင်ရေးတဲ့အခါ data ပျက်စီးတတ်ပါတယ် (Data Race)။ mu.Lock() နဲ့ defer mu.Unlock() သုံးပြီး တစ်ကြိမ်မှာ တစ်ခုသာ ဝင်ခွင့်ပေးရပါတယ်။',
      },
      {
        heading: '၂။ Worker Pool Pattern',
        body: 'အလုပ် ၁၀,၀၀၀ ရှိတိုင်း Goroutine ၁၀,၀၀၀ ဖွင့်မယ့်အစား Worker အရေအတွက် (ဥပမာ 3 workers) ကို ကန့်သတ်ပြီး `jobs` channel ကနေ ယူလုပ်စေတဲ့ pattern ဖြစ်ပါတယ်။ Memory နဲ့ CPU ကို ထိန်းချုပ်နိုင်ပါတယ်။',
      },
      {
        heading: '၃။ errgroup နှင့် Rate Limiting',
        body: 'golang.org/x/sync/errgroup က WaitGroup လို စောင့်ပေးတဲ့အပြင် Goroutine တစ်ခုခု error တက်တာနဲ့ error ကို ပြန်ဖမ်းပေးနိုင်ပါတယ်။',
      },
    ],
    keyTakeawaysMy: [
      'Code မှာ race condition ရှိမရှိ `go run -race` နဲ့ အမြဲစစ်ဆေးနိုင်ပါတယ်။',
      'Worker Pool ဟာ Email queue, Image processing နဲ့ Batch jobs တွေမှာ အကောင်းဆုံး pattern ဖြစ်ပါတယ်။',
    ],
    quiz: {
      questionMy: 'Go program ထဲမှာ Data Race ရှိမရှိ စစ်ဆေးချင်ရင် ဘယ် flag နဲ့ run ရမလဲ?',
      optionsMy: ['go run -race', 'go run -fast', 'go run -mutex', 'go run -check'],
      correctIndex: 0,
      explanationMy: 'go run -race (သို့) go test -race ဟာ Go ရဲ့ built-in Race Detector ကို ဖွင့်ပြီး စစ်ဆေးပေးပါတယ်။',
    },
  },
  {
    id: 'adv-05-file-upload',
    trackId: 'advance',
    order: 11,
    titleMy: 'Production File Upload Service Architecture',
    subtitleEn: '10.go_upload',
    durationMin: 20,
    repoFolder: '10.go_upload',
    entryFile: '10.go_upload/internal/file/file_handler.go',
    relatedFiles: [
      '10.go_upload/cmd/api/main.go',
      '10.go_upload/internal/app/app.go',
      '10.go_upload/internal/httpServer/router.go',
      '10.go_upload/internal/file/file_handler.go',
      '10.go_upload/internal/file/file_service.go',
      '10.go_upload/internal/file/file_repo.go',
      '10.go_upload/internal/file/file_model.go',
    ],
    runnable: false,
    sampleOutput: `[GIN] Listening and serving HTTP on :8080\nPOST /api/v1/upload -> 201 Created\n{"fileName":"173289_avatar.png","size":48210,"status":"uploaded"}`,
    summaryMy:
      'Multipart file upload API တစ်ခုကို Handler → Service → Repository layer တွေခွဲပြီး Database metadata သိမ်းဆည်းပုံကို လက်တွေ့ code နဲ့ လေ့လာပါမယ်။',
    sectionsMy: [
      {
        heading: '၁။ Layered File Upload Flow',
        body: 'Client ကနေ multipart/form-data နဲ့ file ပို့လိုက်တဲ့အခါ `file_handler.go` က request ကိုလက်ခံပြီး `file_service.go` ဆီပို့ပါတယ်။ Service က file extension/size စစ်ဆေးပြီး disk ပေါ်သိမ်းကာ `file_repo.go` က Database ထဲ metadata မှတ်တမ်းတင်ပါတယ်။',
      },
      {
        heading: '၂။ App Wiring (`internal/app/app.go`)',
        body: 'Database connection, Repository, Service, Handler တွေကို `app.go` တစ်နေရာတည်းမှာ Dependency Injection ပုံစံနဲ့ ချိတ်ဆက်ထားတာကြောင့် code ထိန်းသိမ်းရတာ အရမ်းလွယ်ကူပါတယ်။',
      },
    ],
    keyTakeawaysMy: [
      'Handler ထဲမှာ Business logic နဲ့ SQL query တွေ တိုက်ရိုက်မရေးဘဲ Service/Repo ခွဲထုတ်သင့်ပါတယ်။',
      'Upload လုပ်တဲ့ file နာမည်တွေ မထပ်အောင် UUID/Timestamp prefix ခံသိမ်းသင့်ပါတယ်။',
    ],
    architectureFlow: [
      { label: 'Gin Router', sublabelMy: 'POST /upload', accent: 'cyan' },
      { label: 'file_handler.go', sublabelMy: 'Multipart Parse & Validate', accent: 'emerald' },
      { label: 'file_service.go', sublabelMy: 'Save Disk & Logic', accent: 'amber' },
      { label: 'file_repo.go', sublabelMy: 'Save Metadata to DB', accent: 'cyan' },
    ],
    quiz: {
      questionMy: 'Clean Architecture မှာ Database query တွေကို ဘယ် layer ထဲမှာ ရေးသားသင့်သလဲ?',
      optionsMy: ['Handler Layer', 'Repository Layer', 'Router Layer', 'Config Layer'],
      correctIndex: 1,
      explanationMy: 'Database operation တွေကို Repository layer ထဲမှာ သီးသန့်ထားခြင်းဖြင့် Database ပြောင်းလဲရင်တောင် Business logic ကို မထိခိုက်စေပါဘူး။',
    },
  },

  // ================= TRACK 3: GO + GIN + POSTGRES & MYSQL =================
  {
    id: 'gin-01-notes-crud',
    trackId: 'gin-db',
    order: 12,
    titleMy: 'Gin Framework & Clean CRUD Architecture',
    subtitleEn: '4.Golang_notes_CRUD',
    durationMin: 25,
    repoFolder: '4.Golang_notes_CRUD',
    entryFile: '4.Golang_notes_CRUD/internal/notes/notes_handler.go',
    relatedFiles: [
      '4.Golang_notes_CRUD/cmd/api/main.go',
      '4.Golang_notes_CRUD/internal/config/config.go',
      '4.Golang_notes_CRUD/internal/server/router.go',
      '4.Golang_notes_CRUD/internal/notes/notes_model.go',
      '4.Golang_notes_CRUD/internal/notes/notes_handler.go',
      '4.Golang_notes_CRUD/internal/notes/notes_repo.go',
      '4.Golang_notes_CRUD/internal/notes/notes_route.go',
    ],
    runnable: false,
    sampleOutput: `[GIN] POST /api/notes -> 201 Created\n{\n  "id": "6749a12e...",\n  "title": "Learn Gin CRUD",\n  "content": "Clean Architecture in Go"\n}`,
    summaryMy:
      'Gin Framework (`github.com/gin-gonic/gin`) ကိုသုံးပြီး CRUD REST API တစ်ခုကို Model, Repository, Handler, Route တွေနဲ့ စနစ်တကျ ဖွဲ့စည်းတည်ဆောက်ပုံကို လေ့လာပါမယ်။',
    sectionsMy: [
      {
        heading: '၁။ Feature-Based Folder Structure',
        body: '`internal/notes/` အောက်မှာ notes နဲ့ဆိုင်တဲ့ model, repo, handler, route အားလုံးကို တစ်စုတစ်စည်းတည်း ထားရှိခြင်းဖြင့် feature အသစ်တွေတိုးလာတဲ့အခါ ရှာရပြင်ရ လွယ်ကူစေပါတယ်။',
      },
      {
        heading: '၂။ Gin Context (`*gin.Context`)',
        body: 'Gin handler တိုင်းမှာ `c *gin.Context` ပါဝင်ပါတယ်။ `c.ShouldBindJSON(&req)` နဲ့ JSON body validate လုပ်နိုင်ပြီး `c.JSON(http.StatusOK, data)` နဲ့ response ပြန်နိုင်ပါတယ်။',
      },
      {
        heading: '၃။ Air Hot Reload (`.air.toml`)',
        body: 'Development ကာလမှာ code ပြင်တိုင်း server ကို လက်နဲ့ပြန် restart မလုပ်ရအောင် `air` tool ကို `.air.toml` config နဲ့ တွဲသုံးထားပါတယ်။',
      },
    ],
    keyTakeawaysMy: [
      'c.ShouldBindJSON() က struct validation tag (binding:"required") တွေကို အလိုအလျောက် စစ်ပေးပါတယ်။',
      'Config တွေကို .env ဖိုင်ကနေ internal/config/config.go ဖြင့် load လုပ်ခြင်းဟာ Best Practice ဖြစ်ပါတယ်။',
    ],
    quiz: {
      questionMy: 'Gin Handler ထဲမှာ Request JSON body ကို Struct ထဲဖတ်ပြီး validate လုပ်ဖို့ ဘယ် method ကို သုံးသလဲ?',
      optionsMy: [
        'c.ShouldBindJSON(&req)',
        'c.ParseHTML(&req)',
        'c.ReadSQL(&req)',
        'c.WriteJSON(&req)',
      ],
      correctIndex: 0,
      explanationMy: 'c.ShouldBindJSON(&req) ဟာ JSON payload ကို struct ထဲ bind လုပ်ပေးပြီး validation error ရှိရင် error ပြန်ပေးပါတယ်။',
    },
  },
  {
    id: 'gin-02-jwt-middleware',
    trackId: 'gin-db',
    order: 13,
    titleMy: 'JWT Authentication နှင့် Role-Based Middleware',
    subtitleEn: '5.golang_auth',
    durationMin: 25,
    repoFolder: '5.golang_auth',
    entryFile: '5.golang_auth/internal/middleware/auth.go',
    relatedFiles: [
      '5.golang_auth/internal/auth/jwt.go',
      '5.golang_auth/internal/middleware/auth.go',
      '5.golang_auth/internal/middleware/role.go',
      '5.golang_auth/internal/httpServer/router.go',
      '5.golang_auth/internal/user/users_service.go',
    ],
    runnable: false,
    sampleOutput: `POST /api/auth/login -> 200 OK {"token":"eyJhbGciOiJIUzI1NiIs...","role":"admin"}\nGET  /api/admin/users (without token) -> 401 Unauthorized\nGET  /api/admin/users (with role=user) -> 403 Forbidden`,
    summaryMy:
      'Password ကို bcrypt နဲ့ Hash လုပ်ခြင်း၊ `golang-jwt/jwt/v5` ဖြင့် Access Token ထုတ်ပေးခြင်းနှင့် Gin Middleware (`auth.go`, `role.go`) ဖြင့် Protected Routes များ ကာကွယ်ပုံကို လေ့လာပါမယ်။',
    sectionsMy: [
      {
        heading: '၁။ Password Hashing (`bcrypt`)',
        body: 'User password တွေကို Database ထဲမှာ plain text အတိုင်း ဘယ်တော့မှ မသိမ်းရပါဘူး။ `golang.org/x/crypto/bcrypt` ရဲ့ `GenerateFromPassword` နဲ့ hash လုပ်သိမ်းပြီး login ဝင်တဲ့အခါ `CompareHashAndPassword` နဲ့ စစ်ဆေးပါတယ်။',
      },
      {
        heading: '၂။ JWT Token & Auth Middleware',
        body: 'Login အောင်မြင်ရင် User ID နဲ့ Role ပါတဲ့ JWT Token ထုတ်ပေးပါတယ်။ Protected route တွေကို မဝင်ခင် `middleware/auth.go` က `Authorization: Bearer <token>` header ကို စစ်ဆေးပြီး မှန်ကန်မှ `c.Set("userID", ...)` နဲ့ `c.Next()` ကို ခေါ်ပေးပါတယ်။',
      },
      {
        heading: '၃။ Role-Based Access Control (`role.go`)',
        body: 'Admin သာ ဝင်ခွင့်ရှိတဲ့ route တွေအတွက် `role.go` middleware ကို ထပ်ဆင့်ခံထားပြီး role မကိုက်ညီရင် `403 Forbidden` (c.AbortWithStatusJSON) ပြန်ပေးပါတယ်။',
      },
    ],
    keyTakeawaysMy: [
      'Token မမှန်ရင် `c.AbortWithStatusJSON(401, ...)` ခေါ်မှ နောက် handler ဆီ ဆက်မသွားမှာ ဖြစ်ပါတယ်။',
      'JWT Secret key ကို code ထဲ hardcode မလုပ်ဘဲ `.env` ထဲမှာပဲ ထားရပါမယ်။',
    ],
    architectureFlow: [
      { label: 'Client Request', sublabelMy: 'Bearer JWT Header', accent: 'cyan' },
      { label: 'auth.go Middleware', sublabelMy: 'Verify JWT & Extract Claims', accent: 'emerald' },
      { label: 'role.go Middleware', sublabelMy: 'Check Admin / User Role', accent: 'amber' },
      { label: 'Protected Handler', sublabelMy: 'Business Logic Execute', accent: 'cyan' },
    ],
    quiz: {
      questionMy: 'Gin Middleware ထဲမှာ Authentication မအောင်မြင်ရင် နောက် Handler ဆီ ဆက်မသွားအောင် ဘာခေါ်ပေးရမလဲ?',
      optionsMy: [
        'c.Next()',
        'c.AbortWithStatusJSON(http.StatusUnauthorized, ...)',
        'return nil',
        'c.Redirect()',
      ],
      correctIndex: 1,
      explanationMy: 'Gin middleware မှာ `return` ရုံနဲ့ chain မရပ်ပါဘူး။ `c.Abort()` သို့မဟုတ် `c.AbortWithStatusJSON(...)` ခေါ်မှသာ နောက် handler တွေ ဆက်မ run မှာ ဖြစ်ပါတယ်။',
    },
  },
  {
    id: 'gin-03-postgres',
    trackId: 'gin-db',
    order: 14,
    titleMy: 'Go + Gin + PostgreSQL (psql / GORM & pgx)',
    subtitleEn: '7.golang_auth_postgres',
    durationMin: 28,
    repoFolder: '7.golang_auth_postgres',
    entryFile: '7.golang_auth_postgres/internal/db/postgres.go',
    relatedFiles: [
      '7.golang_auth_postgres/go.mod',
      '7.golang_auth_postgres/.env.example',
      '7.golang_auth_postgres/cmd/api/main.go',
      '7.golang_auth_postgres/internal/app/app.go',
      '7.golang_auth_postgres/internal/config/config.go',
      '7.golang_auth_postgres/internal/db/postgres.go',
      '7.golang_auth_postgres/internal/user/users_model.go',
      '7.golang_auth_postgres/internal/user/users_repo.go',
    ],
    runnable: false,
    sampleOutput: `Connected to PostgreSQL\n[GIN-debug] POST   /api/v1/auth/register\n[GIN-debug] POST   /api/v1/auth/login\n[GIN-debug] GET    /api/v1/health -> 200 OK {"db":"postgres","status":"healthy"}`,
    summaryMy:
      'PostgreSQL (`psql`) Database ကို Go + Gin + GORM (`gorm.io/driver/postgres` + `pgx/v5`) ဖြင့် Connection Pool စနစ်တကျ ချိတ်ဆက်ပုံ၊ AutoMigrate နှင့် Graceful Disconnect တို့ကို လေ့လာပါမယ်။',
    sectionsMy: [
      {
        heading: '၁။ PostgreSQL Connection Pool Configuration',
        body: '`internal/db/postgres.go` ထဲမှာ `gorm.Open(postgres.Open(cfg.PostgresDSN()), ...)` နဲ့ ချိတ်ဆက်ပြီး `sqlDB.SetMaxOpenConns(25)`, `SetMaxIdleConns(10)`, `SetConnMaxLifetime(5 * time.Minute)` တို့ဖြင့် Production connection pool ကို ချိန်ညှိထားပါတယ်။',
      },
      {
        heading: '၂။ Context Ping & AutoMigrate',
        body: 'Server စတက်ချိန်မှာ 5-second timeout context နဲ့ `sqlDB.PingContext(ctx)` စစ်ဆေးပြီး Database တကယ်ချိတ်ဆက်နိုင်မှ `AutoMigrate(&user.UserRecord{})` ဖြင့် table schema ကို အလိုအလျောက် တည်ဆောက်ပေးပါတယ်။',
      },
      {
        heading: '၃။ Postgres DSN & `.env` Setup',
        body: '`host=localhost user=postgres password=... dbname=... port=5432 sslmode=disable` ပုံစံ DSN ကို `godotenv` ဖြင့် `.env` ဖိုင်ကနေ ဖတ်ယူအသုံးပြုပါတယ်။',
      },
    ],
    keyTakeawaysMy: [
      'Connection Pool (MaxOpenConns / MaxIdleConns) သတ်မှတ်ခြင်းက traffic များချိန် DB crash မဖြစ်အောင် ကာကွယ်ပေးပါတယ်။',
      'Server ပိတ်တဲ့အခါ `db.Disconnect(pgDB)` ဖြင့် connection များကို စနစ်တကျ ပြန်ပိတ်ပေးပါတယ်။',
    ],
    architectureFlow: [
      { label: '.env + config.go', sublabelMy: 'Postgres DSN တည်ဆောက်', accent: 'cyan' },
      { label: 'gorm + pgx/v5', sublabelMy: 'Connection Pool (Max 25)', accent: 'emerald' },
      { label: 'PingContext(5s)', sublabelMy: 'DB Health စစ်ဆေး', accent: 'amber' },
      { label: 'AutoMigrate', sublabelMy: 'users Table ဖန်တီး', accent: 'cyan' },
    ],
    quiz: {
      questionMy: '7.golang_auth_postgres project ထဲမှာ PostgreSQL connection pool ကို configure လုပ်ဖို့ ဘယ် object ကို အရင်ယူရသလဲ?',
      optionsMy: [
        'sqlDB, err := db.DB()',
        'gin.Default()',
        'jwt.New()',
        'os.Getenv()',
      ],
      correctIndex: 0,
      explanationMy: 'GORM `*gorm.DB` ကနေ underlying `*sql.DB` ကို `db.DB()` နဲ့ ထုတ်ယူပြီးမှ `SetMaxOpenConns`, `SetMaxIdleConns` တို့ကို သတ်မှတ်ရပါတယ်။',
    },
  },
  {
    id: 'gin-04-mysql',
    trackId: 'gin-db',
    order: 15,
    titleMy: 'Go + Gin + MySQL နှင့် PostgreSQL vs MySQL နှိုင်းယှဉ်ချက်',
    subtitleEn: '8.golang_auth_mysql',
    durationMin: 28,
    repoFolder: '8.golang_auth_mysql',
    entryFile: '8.golang_auth_mysql/internal/db/mysql.go',
    relatedFiles: [
      '8.golang_auth_mysql/go.mod',
      '8.golang_auth_mysql/.env.example',
      '8.golang_auth_mysql/cmd/api/main.go',
      '8.golang_auth_mysql/internal/app/app.go',
      '8.golang_auth_mysql/internal/config/config.go',
      '8.golang_auth_mysql/internal/db/mysql.go',
      '8.golang_auth_mysql/internal/user/users_model.go',
      '8.golang_auth_mysql/internal/user/users_repo.go',
    ],
    runnable: false,
    sampleOutput: `Connected to MySQL\n[GIN-debug] POST   /api/v1/auth/register\n[GIN-debug] POST   /api/v1/auth/login\n[GIN-debug] GET    /api/v1/health -> 200 OK {"db":"mysql","status":"healthy"}`,
    summaryMy:
      'Clean Architecture ကြောင့် Repository/Service/Handler တွေကို မပြင်ဘဲ Database Driver တစ်ခုတည်းကို PostgreSQL ကနေ MySQL (`gorm.io/driver/mysql` + `go-sql-driver/mysql`) သို့ ဘယ်လိုပြောင်းသုံးနိုင်သလဲ လေ့လာပါမယ်။',
    sectionsMy: [
      {
        heading: '၁။ MySQL Driver & DSN Format',
        body: 'MySQL မှာ `gorm.io/driver/mysql` ကို သုံးပြီး DSN format က `user:pass@tcp(127.0.0.1:3306)/dbname?charset=utf8mb4&parseTime=True&loc=Local` ဖြစ်ပါတယ်။ `parseTime=True` မပါရင် Go `time.Time` field တွေ scan လုပ်တဲ့အခါ error တက်တတ်ပါတယ်။',
      },
      {
        heading: '၂။ PostgreSQL vs MySQL Architecture Comparison',
        body: 'သင့် repo ထဲက `7.golang_auth_postgres` နဲ့ `8.golang_auth_mysql` ကို နှိုင်းယှဉ်ကြည့်ရင် `users_handler.go`, `users_service.go`, `jwt.go`, `middleware/` တို့ဟာ အတူတူနီးပါး ဖြစ်နေတာကို တွေ့ရပါမယ်။ `internal/db/` နဲ့ `config.go` တို့ပဲ ပြောင်းလဲသွားတာဟာ Layered Architecture ရဲ့ အကြီးမားဆုံး အကျိုးကျေးဇူးပါ။',
      },
      {
        heading: '၃။ utf8mb4 နှင့် မြန်မာစာ Storage',
        body: 'MySQL မှာ မြန်မာစာ (Unicode) နဲ့ Emoji တွေကို အမှားအယွင်းမရှိ သိမ်းနိုင်ဖို့ DSN ထဲမှာ `charset=utf8mb4` ကို မဖြစ်မနေ ထည့်သွင်းပေးရပါတယ်။',
      },
    ],
    keyTakeawaysMy: [
      'MySQL DSN မှာ `parseTime=True` နဲ့ `charset=utf8mb4` ကို မမေ့ပါနဲ့။',
      'Layered Architecture ကြောင့် Postgres ကနေ MySQL ပြောင်းရာမှာ Business Logic ကို ပြင်စရာမလိုပါ။',
    ],
    architectureFlow: [
      { label: 'Gin Handler & JWT', sublabelMy: 'Postgres & MySQL ၂ ခုလုံးအတူတူ', accent: 'emerald' },
      { label: 'UserService & Repo', sublabelMy: 'GORM Interface ကြောင့် မပြောင်းလဲ', accent: 'cyan' },
      { label: 'internal/db/mysql.go', sublabelMy: 'mysql.Open(MySQLDSN)', accent: 'amber' },
    ],
    quiz: {
      questionMy: 'Go GORM + MySQL DSN ထဲမှာ `time.Time` field တွေကို အဆင်ပြေပြေ ဖတ်နိုင်ဖို့ ဘယ် parameter ထည့်ပေးရမလဲ?',
      optionsMy: [
        'parseTime=True',
        'sslmode=disable',
        'timeZone=UTC',
        'autoTime=1',
      ],
      correctIndex: 0,
      explanationMy: 'MySQL driver (`go-sql-driver/mysql`) က DATETIME/TIMESTAMP တွေကို Go ရဲ့ `time.Time` အဖြစ် scan လုပ်နိုင်ဖို့ `parseTime=True` မဖြစ်မနေ လိုအပ်ပါတယ်။',
    },
  },
];
