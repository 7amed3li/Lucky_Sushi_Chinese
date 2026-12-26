'use client';

import { useState } from 'react';
import { FaChevronDown, FaCircleQuestion } from 'react-icons/fa6';
import { useLang } from '@/context/LangContext';

const FAQ = {
  tr: {
    title: 'Sıkça Sorulan Sorular',
    sub: 'Sipariş, şubeler ve çalışma saatleri hakkında en çok merak edilenler.',
    items: [
      ['Gece kaça kadar açıksınız?', 'Alibeyköy şubemiz her gün 10.45 ile 04.00 arasında, Zeytinburnu ve Reşitpaşa şubelerimiz 11.00 ile 03.00 arasında hizmet verir. Gece yarısından sonra da sıcak ramen ve taze sushi sipariş edebilirsiniz.'],
      ['Kaç şubeniz var, hangisinde oturabilirim?', 'Üç şubemiz var. Alibeyköy merkez şubemizde restoran, gel al ve paket servis bulunur. Reşitpaşa şubemiz paket servis mutfağı olarak çalışır; Zeytinburnu şubemizin servis bilgisi sipariş sırasında WhatsApp üzerinden netleşir.'],
      ['Nasıl sipariş verebilirim?', 'Menüden beğendiğiniz ürünleri seçip sepetinizi WhatsApp üzerinden şubenize gönderebilir, dilerseniz şubeyi telefonla arayarak da sipariş oluşturabilirsiniz.'],
      ['Hangi bölgelere paket servis yapıyorsunuz?', 'Alibeyköy şubesi Eyüpsultan, Gaziosmanpaşa ve Kağıthane çevresine, Zeytinburnu şubesi Zeytinburnu, Bakırköy, Fatih ve Topkapı çevresine, Reşitpaşa şubesi Sarıyer, Maslak, İstinye ve Beşiktaş çevresine servis yapar.'],
      ['Menüde neler var?', 'Menümüzde 140 çeşitten fazla Asya lezzeti bulunur. Sushi setleri ve roll çeşitlerinin yanında wok erişteler, ramen, Çin mutfağından sıcak yemekler ve başlangıçlar sunuyoruz.'],
      ['Alibeyköy şubesi nerede?', 'Merkez şubemiz Alibeyköy, Çırçır Cd. 25 A, 34060 Eyüpsultan, İstanbul adresindedir.'],
    ],
  },
  en: {
    title: 'Frequently Asked Questions',
    sub: 'The questions guests ask us most about ordering, branches and opening hours.',
    items: [
      ['How late are you open?', 'Our Alibeyköy branch serves every day from 10:45 to 04:00, while Zeytinburnu and Reşitpaşa serve from 11:00 to 03:00. You can order hot ramen and fresh sushi well past midnight.'],
      ['How many branches do you have, and where can I sit down?', 'We have three branches. Alibeyköy, our main branch, offers dine-in, takeaway and delivery. Reşitpaşa works as a delivery kitchen; Zeytinburnu service details are confirmed on WhatsApp when ordering.'],
      ['How do I place an order?', 'Pick your favourites from the menu and send your basket to your branch on WhatsApp, or simply call the branch and order by phone.'],
      ['Which areas do you deliver to?', 'Alibeyköy delivers around Eyüpsultan, Gaziosmanpaşa and Kağıthane. Zeytinburnu covers Zeytinburnu, Bakırköy, Fatih and Topkapı. Reşitpaşa covers Sarıyer, Maslak, İstinye and Beşiktaş.'],
      ['What is on the menu?', 'Our menu holds more than 140 Asian dishes. Alongside sushi sets and rolls you will find wok noodles, ramen, hot Chinese dishes and starters.'],
      ['Where is the Alibeyköy branch?', 'Our main branch is at Alibeyköy, Çırçır Cd. 25 A, 34060 Eyüpsultan, Istanbul.'],
    ],
  },
  ar: {
    title: 'الأسئلة الشائعة',
    sub: 'أكثر ما يسألنا عنه الضيوف حول الطلب والفروع وساعات العمل.',
    items: [
      ['حتى أي ساعة تفتحون في الليل؟', 'فرع أليبيكوي يخدم كل يوم من 10:45 حتى 04:00، وفرعا زيتين بورنو ورشيت باشا من 11:00 حتى 03:00. يمكنك طلب رامن ساخن وسوشي طازج حتى بعد منتصف الليل.'],
      ['كم فرعاً لديكم، وأين يمكنني الجلوس؟', 'لدينا ثلاثة فروع. فرع أليبيكوي الرئيسي فيه صالة للجلوس واستلام من الفرع وتوصيل، فرع رشيت باشا مطبخ توصيل، وتفاصيل خدمة فرع زيتين بورنو تؤكد عبر واتساب عند الطلب.'],
      ['كيف أطلب؟', 'اختر أطباقك من المنيو وأرسل سلتك إلى الفرع عبر واتساب، أو اتصل بالفرع هاتفياً واطلب مباشرة.'],
      ['إلى أي مناطق توصلون؟', 'فرع أليبيكوي يوصل إلى أيوب سلطان وغازي عثمان باشا وكاغيتهانه وما حولها، وفرع زيتين بورنو إلى زيتين بورنو وباكركوي والفاتح وتوبكابي، وفرع رشيت باشا إلى ساريير ومسلك وإستينيه وبشكتاش.'],
      ['ماذا يوجد في المنيو؟', 'في منيونا أكثر من 140 صنفاً آسيوياً. بجانب أطقم السوشي والرولات تجد نودلز الووك والرامن وأطباقاً صينية ساخنة ومقبلات.'],
      ['أين يقع فرع أليبيكوي؟', 'فرعنا الرئيسي في أليبيكوي، شارع تشيرتشير 25 A، الرمز 34060 أيوب سلطان، إسطنبول.'],
    ],
  },
  ru: {
    title: 'Частые вопросы',
    sub: 'Что гости спрашивают чаще всего о заказе, филиалах и часах работы.',
    items: [
      ['До скольки вы открыты ночью?', 'Филиал в Алибейкёе работает каждый день с 10:45 до 04:00, а Зейтинбурну и Решитпаша с 11:00 до 03:00. Горячий рамен и свежие суши можно заказать и после полуночи.'],
      ['Сколько у вас филиалов и где можно посидеть?', 'У нас три филиала. В главном, в Алибейкёе, есть зал, самовывоз и доставка. Решитпаша работает как кухня доставки; детали обслуживания в Зейтинбурну уточняются в WhatsApp при заказе.'],
      ['Как сделать заказ?', 'Выберите блюда в меню и отправьте корзину филиалу в WhatsApp или просто позвоните в филиал и закажите по телефону.'],
      ['В какие районы вы доставляете?', 'Алибейкёй доставляет по Эйюпсултану, Газиосманпаше и Кягытхане. Зейтинбурну охватывает Зейтинбурну, Бакыркёй, Фатих и Топкапы. Решитпаша охватывает Сарыер, Маслак, Истинье и Бешикташ.'],
      ['Что есть в меню?', 'В меню больше 140 азиатских блюд. Рядом с суши-сетами и роллами вы найдёте вок-лапшу, рамен, горячие китайские блюда и закуски.'],
      ['Где находится филиал в Алибейкёе?', 'Главный филиал находится по адресу: Алибейкёй, ул. Чырчыр 25 A, 34060 Эйюпсултан, Стамбул.'],
    ],
  },
  zh: {
    title: '常见问题',
    sub: '客人最常问的下单、分店和营业时间问题。',
    items: [
      ['你们晚上营业到几点？', 'Alibeyköy 分店每天 10:45 到 04:00 营业，Zeytinburnu 和 Reşitpaşa 分店 11:00 到 03:00 营业。午夜之后也能点到热拉面和新鲜寿司。'],
      ['你们有几家分店，哪家可以堂食？', '我们有三家分店。主店 Alibeyköy 可以堂食、自取和外送，Reşitpaşa 为外送厨房；Zeytinburnu 的服务详情在下单时通过WhatsApp确认。'],
      ['怎么下单？', '在菜单里选好喜欢的菜，把购物篮通过 WhatsApp 发给分店，也可以直接打电话到分店下单。'],
      ['你们配送哪些区域？', 'Alibeyköy 配送 Eyüpsultan、Gaziosmanpaşa 和 Kağıthane 一带，Zeytinburnu 配送 Zeytinburnu、Bakırköy、Fatih 和 Topkapı，Reşitpaşa 配送 Sarıyer、Maslak、İstinye 和 Beşiktaş。'],
      ['菜单里有什么？', '菜单上有 140 多道亚洲菜。除了寿司套餐和寿司卷，还有炒面、拉面、中式热菜和小吃。'],
      ['Alibeyköy 分店在哪里？', '主店地址是 Alibeyköy, Çırçır Cd. 25 A, 34060 Eyüpsultan, Istanbul。'],
    ],
  },
};

export default function FaqAccordion() {
  const { lang } = useLang();
  const data = FAQ[lang] || FAQ.tr;
  const [openIndex, setOpenIndex] = useState(0);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.items.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <section id="faq" className="home-faq-section" aria-label={data.title}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="home-faq-header">
        <span className="home-section-badge">
          <FaCircleQuestion style={{ marginInlineEnd: '6px' }} aria-hidden="true" />
          {data.title}
        </span>
        <h2 className="home-section-title">{data.title}</h2>
        <p className="home-section-sub">{data.sub}</p>
      </div>
      <div className="home-faq-list">
        {data.items.map(([q, a], i) => {
          const open = openIndex === i;
          return (
            <div key={q} className={`home-faq-card${open ? ' is-open' : ''}`}>
              <h3 className="home-faq-q-wrap">
                <button
                  type="button"
                  className="home-faq-q"
                  aria-expanded={open}
                  aria-controls={`home-faq-panel-${i}`}
                  id={`home-faq-button-${i}`}
                  onClick={() => setOpenIndex(open ? -1 : i)}
                >
                  <span>{q}</span>
                  <span className="home-faq-chevron" aria-hidden="true">
                    <FaChevronDown />
                  </span>
                </button>
              </h3>
              <div
                className="home-faq-panel"
                id={`home-faq-panel-${i}`}
                role="region"
                aria-labelledby={`home-faq-button-${i}`}
                aria-hidden={!open}
              >
                <div className="home-faq-panel-inner">
                  <p className="home-faq-a">{a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
