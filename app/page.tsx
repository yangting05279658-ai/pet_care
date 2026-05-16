"use client";

import Image from "next/image";
import { FormEvent, ReactNode, useState } from "react";

const navItems = [
  ["服务", "services"],
  ["环境", "studio"],
  ["护理标准", "care"],
  ["套餐", "pricing"],
  ["口碑", "reviews"],
  ["位置", "location"],
];

const services = [
  {
    title: "日常洁净洗护",
    copy: "温和清洁、护毛素、足底清理、耳眼护理和基础吹干。",
    cta: "预约基础洗护",
  },
  {
    title: "精致造型修剪",
    copy: "按品种比例、生活习惯和季节温度做实用又好看的造型。",
    cta: "预约造型",
  },
  {
    title: "深层皮毛护理",
    copy: "针对干燥、打结、换毛期和敏感皮肤，使用分区护理方案。",
    cta: "咨询护理",
  },
  {
    title: "幼宠适应训练",
    copy: "降低水声、风机和陌生环境刺激，帮助第一次洗护更顺利。",
    cta: "安排体验",
  },
];

const slides = [
  {
    src: "/assets/carousel/pet-grooming-wash-spa.png",
    alt: "宠物洗护水疗区",
    label: "查看洗护水疗区",
  },
  {
    src: "/assets/carousel/pet-grooming-vip-drying.png",
    alt: "独立吹干护理区",
    label: "查看独立吹干区",
  },
  {
    src: "/assets/carousel/pet-grooming-reception.png",
    alt: "宠物洗护馆接待区",
    label: "查看接待区",
  },
];

const plans = [
  {
    title: "轻松洗净",
    price: "¥88",
    featured: false,
    items: ["基础清洁洗护", "耳眼护理", "足底和腹底清理"],
  },
  {
    title: "精致全护理",
    price: "¥168",
    featured: true,
    items: ["洗护加护毛", "局部造型修剪", "护理记录和下次建议"],
  },
  {
    title: "焕新造型",
    price: "¥268",
    featured: false,
    items: ["全身造型设计", "毛结处理方案", "拍照留档"],
  },
];

const reviews = [
  {
    copy: "我家小狗很怕吹风，店员会先陪它适应声音，洗完没有应激，毛也很蓬松。",
    author: "李女士 / 比熊",
  },
  {
    copy: "长毛猫打结处理得很耐心，哪些地方需要回家梳也讲得清楚，价格透明。",
    author: "陈先生 / 布偶猫",
  },
  {
    copy: "预约很准时，护理记录发得详细。现在固定每个月来一次，省心很多。",
    author: "周女士 / 柯基",
  },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [toast, setToast] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get("name")?.toString().trim() || "您";

    setToast(`${name}，预约信息已收到。我们会尽快与您确认到店时间。`);
    form.reset();
    window.setTimeout(() => setToast(""), 3600);
  }

  return (
    <>
      <Header />
      <main id="top">
        <section className="hero grid items-stretch" aria-label="宠物洗护店主视觉">
          <Image
            src="/assets/hero-pet-grooming.png"
            alt="宠物洗护师照顾小狗"
            fill
            priority
            sizes="100vw"
            className="absolute inset-0 h-full object-cover"
          />
          <div className="wrap relative z-[2] grid content-center py-20 md:py-24">
            <div className="max-w-[620px]">
              <div className="eyebrow mb-[18px] inline-flex items-center gap-2 text-sm font-extrabold text-[#155955]">
                猫狗洗护、造型、皮毛护理
              </div>
              <h1 className="max-w-[590px] text-[46px] font-extrabold leading-[0.98] md:text-[86px]">
                让每一次洗护，都像一次安心的小假期。
              </h1>
              <p className="my-6 max-w-[520px] text-lg leading-[1.8] text-[#405054] md:mb-8">
                沐悦宠物洗护馆为猫咪和狗狗提供预约制护理。安静分区、透明流程、低刺激产品，让怕水怕吹风的小家伙也能慢慢放松。
              </p>
              <div className="flex flex-wrap gap-3.5">
                <a className="button" href="#booking">
                  立即预约
                </a>
                <a className="button secondary" href="#pricing">
                  查看套餐
                </a>
              </div>
              <div
                className="mt-11 grid w-full max-w-[580px] grid-cols-1 border border-black/10 bg-white/70 shadow-[0_18px_38px_rgba(31,42,46,0.1)] sm:grid-cols-3"
                aria-label="门店数据"
              >
                {[
                  ["35 分钟", "基础小型犬洗护最快完成"],
                  ["1 对 1", "专属美容师全程护理"],
                  ["4.9/5", "顾客复购评分"],
                ].map(([value, label]) => (
                  <div
                    className="min-h-[90px] border-b border-black/10 p-[18px] sm:border-b-0 sm:border-r sm:last:border-r-0"
                    key={value}
                  >
                    <strong className="block text-[25px] text-[#155955]">{value}</strong>
                    <span className="mt-1.5 block text-[13px] leading-[1.4] text-[#647174]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Services />
        <section className="bg-white py-[88px]" id="studio">
          <div className="wrap grid items-center gap-[34px] lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative min-h-[360px] overflow-hidden bg-[#dcebe7] shadow-[var(--shadow)] md:min-h-[520px]" aria-label="门店环境图片轮播">
              {slides.map((slide, index) => (
                <figure
                  className={`absolute inset-0 m-0 transition-opacity duration-500 ${
                    activeSlide === index ? "opacity-100" : "opacity-0"
                  }`}
                  key={slide.src}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover"
                  />
                </figure>
              ))}
            </div>
            <div>
              <div className="eyebrow mb-[18px] inline-flex items-center gap-2 text-sm font-extrabold text-[#155955]">
                门店环境
              </div>
              <h2 className="text-[32px] font-extrabold leading-[1.08] md:text-[52px]">
                动线分区清楚，减少宠物互相干扰。
              </h2>
              <p className="mt-[18px] leading-[1.78] text-[#647174]">
                接待、洗护、吹干和等待区域分开安排。胆小宠物可选择安静时段到店，多宠家庭也能提前预留连续护理时间。
              </p>
              <div className="mt-7 flex gap-2.5" aria-label="切换门店环境图片">
                {slides.map((slide, index) => (
                  <button
                    className={`h-2 w-[42px] cursor-pointer rounded-full border-0 p-0 ${
                      activeSlide === index ? "bg-[#227c76]" : "bg-[#227c76]/20"
                    }`}
                    type="button"
                    aria-label={slide.label}
                    onClick={() => setActiveSlide(index)}
                    key={slide.label}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <Care />
        <Pricing />
        <Reviews />
        <Location />
        <BookingForm onSubmit={handleSubmit} />
      </main>
      <Footer />
      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-white/60 bg-[#fffdf8]/90 backdrop-blur-[18px]">
      <nav className="mx-auto flex min-h-[72px] w-[min(1180px,calc(100%_-_40px))] items-center justify-between gap-6 max-[620px]:w-[min(1180px,calc(100%_-_28px))]" aria-label="主导航">
        <a className="flex items-center gap-2.5 font-extrabold" href="#top" aria-label="沐悦宠物洗护馆首页">
          <span className="brand-mark" aria-hidden="true" />
          <span>沐悦宠物洗护馆</span>
        </a>
        <div className="hidden items-center gap-[22px] text-[15px] text-[#465457] md:flex">
          {navItems.map(([label, id]) => (
            <a href={`#${id}`} key={id}>
              {label}
            </a>
          ))}
        </div>
        <a className="rounded-full bg-[#227c76] px-[18px] py-[11px] font-bold text-white shadow-[0_14px_26px_rgba(34,124,118,0.2)] max-[620px]:hidden" href="#booking">
          预约洗护
        </a>
      </nav>
    </header>
  );
}

function Services() {
  return (
    <section className="bg-[#f6fbf8] py-[88px]" id="services">
      <div className="wrap">
        <SectionHead
          title="从清洁到造型，按皮毛状态定制。"
          copy="每只宠物到店后先做皮肤、耳道、毛结和情绪观察，再匹配洗护强度和吹干方式。"
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              className="flex min-h-[245px] flex-col justify-between rounded-lg border border-black/10 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow)]"
              key={service.title}
            >
              <div>
                <span className="service-icon block" aria-hidden="true" />
                <h3 className="mt-6 text-[22px] font-extrabold">{service.title}</h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#647174]">
                  {service.copy}
                </p>
              </div>
              <a className="mt-[22px] font-extrabold text-[#155955]" href="#booking">
                {service.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Care() {
  return (
    <section className="py-[88px]" id="care">
      <div className="wrap grid items-center gap-11 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="border border-black/10 bg-white p-[34px] shadow-[0_18px_46px_rgba(31,42,46,0.08)]">
          <h2 className="text-[30px] font-extrabold leading-[1.12] md:text-[48px]">
            看得见的清洁，也要有看不见的标准。
          </h2>
          <p className="mt-4 leading-[1.8] text-[#647174]">
            门店每天分区消毒，毛巾和工具独立编号。洗护结束后会给到护理反馈，包括皮肤异常、耳道状态、毛结位置和下次建议时间。
          </p>
          <ul className="mt-7 grid list-none gap-3.5 p-0">
            {[
              "低刺激洗护产品，按短毛、长毛、敏感肌分开使用。",
              "吹干前先吸水减压，减少长时间热风带来的烦躁。",
              "全程透明报价，发现毛结或皮肤问题先沟通再处理。",
            ].map((item) => (
              <li className="grid grid-cols-[32px_1fr] items-start gap-3" key={item}>
                <span className="check" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="care-visual" role="img" aria-label="宠物洗护门店环境" />
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="bg-[#273537] py-[88px] text-white" id="pricing">
      <div className="wrap">
        <SectionHead
          title="常用套餐清楚明白，到店不临时加价。"
          copy="价格会根据体型、毛量和毛结情况微调，预约后美容师会提前确认。"
          dark
        />
        <div className="grid gap-[18px] lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              className={`rounded-lg border p-7 ${
                plan.featured
                  ? "border-white bg-white text-[#1f2a2e] shadow-[0_24px_60px_rgba(0,0,0,0.18)]"
                  : "border-white/15 bg-white/10 text-white"
              }`}
              key={plan.title}
            >
              <h3 className="text-[22px] font-extrabold">{plan.title}</h3>
              <div className="my-[18px] text-[42px] font-black">
                {plan.price} <small className="text-[15px] font-semibold text-[#647174]">起</small>
              </div>
              <ul className="grid list-none gap-3 p-0 opacity-85">
                {plan.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="bg-white py-[88px]" id="reviews">
      <div className="wrap">
        <SectionHead
          title="熟客放心把小家伙交给我们。"
          copy="我们更看重稳定、细致和可复盘的护理体验，而不是一次性的漂亮照片。"
        />
        <div className="grid gap-[18px] lg:grid-cols-3">
          {reviews.map((review) => (
            <article className="rounded-lg border border-black/10 bg-white p-6" key={review.author}>
              <div className="font-black tracking-[2px] text-[#d9a441]" aria-label="五星评价">
                ★★★★★
              </div>
              <p className="mt-3.5 leading-[1.75] text-[#465457]">{review.copy}</p>
              <strong className="mt-[18px] block">{review.author}</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section className="bg-[#f7fcf7] py-[88px]" id="location">
      <div className="wrap grid items-center gap-9 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <div className="eyebrow mb-[18px] inline-flex items-center gap-2 text-sm font-extrabold text-[#155955]">
            到店地图
          </div>
          <h2 className="text-[32px] font-extrabold leading-[1.08] md:text-[52px]">
            在八达岭国家森林公园里，沿着绿意找到我们。
          </h2>
          <p className="mt-[18px] leading-[1.78] text-[#647174]">
            我们把你发来的地图位置做成了清新的手绘风格：靠近水关路、京包线与八达岭国家森林公园标记处，橙色脚印就是门店位置。
          </p>
          <div className="mt-6 rounded-lg border border-[#227c76]/15 bg-white p-6 shadow-[0_18px_42px_rgba(34,124,118,0.08)]">
            <span className="block text-sm font-extrabold text-[#647174]">门店地址</span>
            <strong className="mt-2 block text-2xl leading-[1.35]">
              北京市延庆区八达岭国家森林公园（地图标记处）
            </strong>
          </div>
        </div>
        <div className="map-card" aria-label="八达岭国家森林公园门店手绘地图" role="img">
          <Image
            src="/assets/badaling-pet-map-ai.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
            aria-hidden="true"
          />
          <div className="store-pin" aria-hidden="true">
            <div className="pin-bubble">沐悦宠物洗护馆</div>
          </div>
          <div className="map-note">森林公园标记附近，到店前可电话确认停车和入园路线。</div>
        </div>
      </div>
    </section>
  );
}

function BookingForm({ onSubmit }: { onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return (
    <section className="bg-[linear-gradient(180deg,var(--paper)_0%,#edf7f4_100%)] py-[88px]" id="booking">
      <div className="wrap grid items-stretch gap-[38px] lg:grid-cols-[0.85fr_1.15fr]">
        <aside className="bg-[#155955] p-[34px] text-white">
          <h2 className="text-[38px] font-extrabold leading-[1.1]">预约到店，减少等待。</h2>
          <p className="mt-4 leading-[1.75] text-white/80">
            填写宠物信息后，我们会根据服务时长预留洗护间。紧急去毛结、赛级造型或多宠同洗建议电话确认。
          </p>
          <div className="mt-7">
            {[
              ["周一至周五", "10:00 - 20:30"],
              ["周六至周日", "09:30 - 21:00"],
              ["门店地址", "八达岭国家森林公园"],
            ].map(([label, value]) => (
              <div className="flex justify-between gap-[18px] border-b border-white/20 py-4" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </aside>
        <form className="border border-black/10 bg-white p-[34px] shadow-[0_18px_44px_rgba(31,42,46,0.08)]" onSubmit={onSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="您的称呼">
              <input name="name" placeholder="例如：王女士" required />
            </Field>
            <Field label="联系电话">
              <input name="phone" placeholder="用于确认预约" required />
            </Field>
            <Field label="宠物类型">
              <select name="pet" required defaultValue="">
                <option value="">请选择</option>
                <option>小型犬</option>
                <option>中大型犬</option>
                <option>短毛猫</option>
                <option>长毛猫</option>
                <option>其他宠物</option>
              </select>
            </Field>
            <Field label="预约服务">
              <select name="service" required defaultValue="">
                <option value="">请选择</option>
                <option>日常洁净洗护</option>
                <option>精致全护理</option>
                <option>焕新造型</option>
                <option>幼宠适应训练</option>
              </select>
            </Field>
            <Field label="预约日期">
              <input type="date" name="date" required />
            </Field>
            <Field label="到店时间">
              <input type="time" name="time" required />
            </Field>
            <label className="grid gap-2 text-sm font-bold text-[#405054] md:col-span-2">
              备注
              <textarea
                name="note"
                placeholder="例如：第一次洗护、怕吹风、毛结位置、皮肤敏感等"
                className="min-h-28 resize-y"
              />
            </label>
          </div>
          <div className="mt-[18px] flex flex-wrap items-center gap-3.5">
            <button className="button" type="submit">
              提交预约
            </button>
            <span className="text-sm text-[#647174]">提交后门店会尽快电话确认。</span>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-bold text-[#405054]">
      {label}
      {children}
    </label>
  );
}

function SectionHead({ title, copy, dark = false }: { title: string; copy: string; dark?: boolean }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-8 max-[920px]:block">
      <h2 className="max-w-[650px] text-[32px] font-extrabold leading-[1.08] md:text-[52px]">
        {title}
      </h2>
      <p className={`max-w-[420px] leading-[1.75] max-[920px]:mt-3.5 ${dark ? "text-white/75" : "text-[#647174]"}`}>
        {copy}
      </p>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1f2a2e] py-8 text-white/75">
      <div className="wrap flex flex-wrap justify-between gap-[18px]">
        <span>沐悦宠物洗护馆</span>
        <span>电话：021-8888-6626 地址：北京市延庆区八达岭国家森林公园</span>
      </div>
    </footer>
  );
}
