import type { Metadata } from 'next'
import { getT } from '@/lib/lang-server'
import type { Lang } from '@/lib/i18n'
import InfoArticle, { type InfoSection } from '@/components/InfoArticle'

export async function generateMetadata(): Promise<Metadata> {
  const { lang } = await getT()
  return { title: content[lang].title }
}

const content: Record<Lang, { title: string; subtitle: string; sections: InfoSection[] }> = {
  ru: {
    title: 'Публичная оферта',
    subtitle:
      'Условия пользования платформой SEVIMLI. Редакция от 1 августа 2026 года.',
    sections: [
      {
        h: '1. Термины',
        p: [
          '- «Платформа» — сайт и приложение SEVIMLI: электронная торговая площадка (маркетплейс).',
          '- «Покупатель» — дееспособное физическое лицо, оформившее заказ.',
          '- «Продавец» — магазин или салон, размещающий свои товары и услуги на Платформе и торгующий от своего имени.',
          '- «Заказ» — оформленная Покупателем заявка на покупку товара у Продавца или запись на его услугу.',
        ],
      },
      {
        h: '2. Роль платформы',
        p: [
          'Платформа — информационный сервис, который связывает Покупателей и Продавцов: витрина, корзина, заказы, записи, сообщество и программа лояльности. Платформа не является продавцом, не производит, не хранит и не доставляет товары и не оказывает услуги салонов.',
          'Договор купли-продажи товара (оказания услуги) заключается напрямую между Покупателем и Продавцом. Обязательства по качеству, срокам, доставке, гарантии и возврату несёт Продавец.',
          'Отношения сторон регулируются Гражданским кодексом Республики Узбекистан, законами «О защите прав потребителей» и «Об электронной коммерции». Оформление заказа означает принятие условий настоящей оферты.',
        ],
      },
      {
        h: '3. Цены и оплата',
        p: [
          '- Цены устанавливают Продавцы; все цены указаны в сумах и включают налоги.',
          '- Цена фиксируется в момент оформления заказа.',
          '- Оплата: онлайн через Payme или Click, если Продавец подключил онлайн-оплату, или при получении, если Продавец поддерживает такой способ. Получателем оплаты за товар является Продавец.',
          '- Зачёркнутая цена — прежняя или рыночная цена того же товара по данным Продавца.',
        ],
      },
      {
        h: '4. Доставка',
        p: [
          'Доставку организует Продавец; условия и сроки указываются на странице товара и при оформлении заказа. Риск случайной гибели товара переходит к Покупателю в момент передачи заказа.',
        ],
      },
      {
        h: '5. Возврат',
        p: [
          'Возврат и обмен осуществляет Продавец по правилам, описанным на странице «Доставка и оплата», в соответствии с Законом «О защите прав потребителей». Косметика надлежащего качества возврату не подлежит. Платформа содействует Покупателю в коммуникации с Продавцом при спорах.',
        ],
      },
      {
        h: '6. Маркировка «100% оригинал»',
        p: [
          'Маркировка «100% оригинал» присваивается товарам Продавцов, которые подтвердили Платформе происхождение товара документами. Маркировку включает администратор Платформы; Продавец сам её не ставит.',
          'Если администратор Платформы отключает Продавцу подтверждение происхождения товара, маркировка снимается со всех его товаров.',
        ],
      },
      {
        h: '7. Сообщество',
        p: [
          'Публикуя посты и отзывы, пользователь гарантирует, что содержание не нарушает закон и права третьих лиц, и передаёт Платформе право показывать этот контент. Запрещены реклама без пометки, оскорбления и заведомо ложные отзывы; такие публикации удаляются.',
        ],
      },
      {
        h: '8. Ответственность и споры',
        p: [
          'Претензии по товарам и услугам направляются Продавцу; претензии к работе Платформы — на hello@sevimli.uz, рассматриваются до 10 рабочих дней. Неурегулированные споры решаются в порядке, установленном законодательством Республики Узбекистан.',
        ],
      },
    ],
  },
  uz: {
    title: 'Ommaviy oferta',
    subtitle:
      'SEVIMLI platformasidan foydalanish shartlari. 2026-yil 1-avgust tahriri.',
    sections: [
      {
        h: '1. Atamalar',
        p: [
          '- «Platforma» — SEVIMLI sayti va ilovasi: elektron savdo maydoni (marketpleys).',
          '- «Xaridor» — buyurtma rasmiylashtirgan muomalaga layoqatli jismoniy shaxs.',
          "- «Sotuvchi» — Platformada o'z tovar va xizmatlarini joylashtirib, o'z nomidan savdo qiluvchi do'kon yoki salon.",
          "- «Buyurtma» — Xaridor tomonidan rasmiylashtirilgan, Sotuvchidan tovar xaridi yoki uning xizmatiga yozilish arizasi.",
        ],
      },
      {
        h: '2. Platformaning roli',
        p: [
          "Platforma — Xaridor va Sotuvchilarni bog'lovchi axborot xizmati: vitrina, savat, buyurtmalar, yozilishlar, hamjamiyat va sodiqlik dasturi. Platforma sotuvchi emas, tovarlarni ishlab chiqarmaydi, saqlamaydi, yetkazmaydi va salon xizmatlarini ko'rsatmaydi.",
          "Tovar oldi-sotdisi (xizmat ko'rsatish) shartnomasi to'g'ridan-to'g'ri Xaridor va Sotuvchi o'rtasida tuziladi. Sifat, muddat, yetkazib berish, kafolat va qaytarish majburiyatlari Sotuvchi zimmasida.",
          "Tomonlar munosabatlari O'zbekiston Respublikasi Fuqarolik kodeksi, «Iste'molchilar huquqlarini himoya qilish to'g'risida» va «Elektron tijorat to'g'risida»gi qonunlar bilan tartibga solinadi. Buyurtma rasmiylashtirish ushbu oferta shartlarini qabul qilishni anglatadi.",
        ],
      },
      {
        h: "3. Narxlar va to'lov",
        p: [
          "- Narxlarni Sotuvchilar belgilaydi; barcha narxlar so'mda va soliqlarni o'z ichiga oladi.",
          '- Narx buyurtma rasmiylashtirilgan paytda qayd etiladi.',
          "- To'lov: Sotuvchi onlayn to'lovni ulagan bo'lsa — Payme yoki Click orqali onlayn, yoki Sotuvchi qo'llab-quvvatlasa — qabul qilishda. Tovar to'lovini oluvchi — Sotuvchi.",
          "- Chizilgan narx — Sotuvchi ma'lumotlariga ko'ra o'sha tovarning avvalgi yoki bozor narxi.",
        ],
      },
      {
        h: '4. Yetkazib berish',
        p: [
          "Yetkazib berishni Sotuvchi tashkil qiladi; shartlar va muddatlar tovar sahifasida va buyurtma rasmiylashtirishda ko'rsatiladi. Tovarning tasodifiy nobud bo'lish xavfi buyurtma topshirilgan paytda Xaridorga o'tadi.",
        ],
      },
      {
        h: '5. Qaytarish',
        p: [
          "Qaytarish va almashtirishni Sotuvchi «Yetkazib berish va to'lov» sahifasida tavsiflangan qoidalar bo'yicha, «Iste'molchilar huquqlarini himoya qilish to'g'risida»gi qonunga muvofiq amalga oshiradi. Sifatli kosmetika qaytarilmaydi. Nizolarda Platforma Xaridorga Sotuvchi bilan muloqotda ko'maklashadi.",
        ],
      },
      {
        h: '6. «100% original» belgisi',
        p: [
          "«100% original» belgisi tovar kelib chiqishini Platformaga hujjatlar bilan tasdiqlagan Sotuvchilarning tovarlariga beriladi. Belgini Platforma administratori yoqadi; Sotuvchi uni o'zi qo'ya olmaydi.",
          "Agar Platforma administratori Sotuvchining tovar kelib chiqishi tasdig'ini o'chirsa, belgi uning barcha tovarlaridan olib tashlanadi.",
        ],
      },
      {
        h: '7. Hamjamiyat',
        p: [
          "Post va sharh e'lon qilar ekan, foydalanuvchi mazmun qonun va uchinchi shaxslar huquqlarini buzmasligini kafolatlaydi hamda Platformaga ushbu kontentni ko'rsatish huquqini beradi. Belgisiz reklama, haqorat va bila turib yolg'on sharhlar taqiqlanadi; bunday e'lonlar o'chiriladi.",
        ],
      },
      {
        h: '8. Javobgarlik va nizolar',
        p: [
          "Tovar va xizmatlar bo'yicha da'volar Sotuvchiga yo'llanadi; Platforma ishiga oid da'volar — hello@sevimli.uz manziliga, 10 ish kunigacha ko'rib chiqiladi. Hal etilmagan nizolar O'zbekiston Respublikasi qonunchiligida belgilangan tartibda hal qilinadi.",
        ],
      },
    ],
  },
  en: {
    title: 'Terms of service',
    subtitle: 'Terms of use of the SEVIMLI platform. Version of 1 August 2026. This translation is provided for convenience; the Russian version prevails.',
    sections: [
      {
        h: '1. Definitions',
        p: [
          '- “Platform” means the SEVIMLI website and app, an online marketplace.',
          '- “Buyer” means a legally capable individual who places an order.',
          '- “Seller” means a shop or salon that lists its products and services on the Platform and sells in its own name.',
          '- “Order” means a Buyer’s request to buy a product from a Seller or to book a Seller’s service.',
        ],
      },
      {
        h: '2. Role of the Platform',
        p: [
          'The Platform is an information service that connects Buyers and Sellers: storefronts, cart, orders, bookings, community and a loyalty program. The Platform is not a seller; it does not manufacture, store or deliver products and does not provide salon services.',
          'The contract for the sale of goods (or provision of services) is concluded directly between the Buyer and the Seller. The Seller is responsible for quality, timing, delivery, warranty and returns.',
          'The relationship between the parties is governed by the Civil Code of the Republic of Uzbekistan and the laws “On Consumer Protection” and “On Electronic Commerce”. Placing an order means accepting the terms of this offer.',
        ],
      },
      {
        h: '3. Prices and payment',
        p: [
          '- Prices are set by Sellers; all prices are in UZS and include taxes.',
          '- The price is fixed at the moment the order is placed.',
          '- Payment: online via Payme or Click, if the Seller has connected online payment, or on delivery, if the Seller supports it. The Seller receives the payment for the product.',
          '- A crossed-out price is the previous or market price of the same product according to the Seller.',
        ],
      },
      {
        h: '4. Delivery',
        p: [
          'Delivery is arranged by the Seller; terms and timing are shown on the product page and at checkout. The risk of accidental loss of the product passes to the Buyer when the order is handed over.',
        ],
      },
      {
        h: '5. Returns',
        p: [
          'Returns and exchanges are handled by the Seller under the rules described on the “Delivery and payment” page and in accordance with the Law “On Consumer Protection”. Cosmetics of proper quality cannot be returned. The Platform helps the Buyer communicate with the Seller in case of disputes.',
        ],
      },
      {
        h: '6. The “100% original” mark',
        p: [
          'The “100% original” mark is given to products from Sellers who have confirmed the products’ origin to the Platform with documents. The mark is turned on by the Platform administrator; Sellers cannot add it themselves.',
          'If the Platform administrator withdraws a Seller’s confirmation of product origin, the mark is removed from all of that Seller’s products.',
        ],
      },
      {
        h: '7. Community',
        p: [
          'By publishing posts and reviews, users confirm that the content does not violate the law or the rights of third parties, and grant the Platform the right to display it. Unlabeled advertising, insults and knowingly false reviews are prohibited; such posts are removed.',
        ],
      },
      {
        h: '8. Liability and disputes',
        p: [
          'Claims about products and services are sent to the Seller; claims about the Platform’s operation go to hello@sevimli.uz and are reviewed within 10 working days. Unresolved disputes are settled in accordance with the laws of the Republic of Uzbekistan.',
        ],
      },
    ],
  },
}

export default async function TermsPage() {
  const { lang } = await getT()
  const c = content[lang]
  return <InfoArticle title={c.title} subtitle={c.subtitle} sections={c.sections} />
}
