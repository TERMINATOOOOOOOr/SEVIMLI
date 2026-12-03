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
    title: 'Помощь',
    subtitle: 'Ответы на вопросы, которые нам задают чаще всего.',
    sections: [
      {
        h: 'SEVIMLI — это магазин?',
        p: [
          'Нет. SEVIMLI — площадка, как Uzum: магазины и салоны открывают здесь свои витрины и продают сами. Мы не продаём и не доставляем товары — мы даём удобный сервис заказа и живое сообщество, а проверенные магазины отмечаем значком.',
        ],
      },
      {
        h: 'У кого я покупаю и кто отвечает за заказ?',
        p: [
          'У конкретного магазина — его название видно на карточке товара и в заказе. Магазин отвечает за качество, доставку и возврат. Если возник спор, платформа выступает медиатором: передаёт претензию магазину и помогает договориться.',
        ],
      },
      {
        h: 'Как убедиться, что косметика — оригинал?',
        p: [
          'Метку «100% оригинал» получают товары магазинов, которые подтвердили SEVIMLI происхождение товара документами; включает её администратор площадки. Проверяйте и сами: в карточке товара указан срок годности — при получении сверьте его и код партии на коробке и флаконе.',
        ],
      },
      {
        h: 'Почему у разных магазинов разные цены?',
        p: [
          'Цену устанавливает каждый магазин сам — на площадке их удобно сравнить. Слишком низкая цена — повод насторожиться: спросите продавца о происхождении товара прямо на странице товара и обратите внимание на метку «100% оригинал».',
        ],
      },
      {
        h: 'Как сделать заказ?',
        p: [
          'Добавьте товар в корзину — из каталога, поиска или прямо из поста в сообществе — укажите адрес и способ оплаты. Статус заказа виден в профиле, о доставке позаботится магазин.',
        ],
      },
      {
        h: 'Как записаться в салон?',
        p: [
          'Откройте страницу салона, выберите услугу, дату и время. Салон подтвердит запись звонком или сообщением; запись видна в профиле. Отмена и перенос — по правилам салона.',
        ],
      },
      {
        h: 'Как работает карта лояльности?',
        p: [
          'Баллы начисляются за каждый завершённый заказ у любого магазина площадки: 1 балл за каждые 1 000 сум, а уровень добавляет к ним бонус — от +1% (Bronze) до +5% (Platinum). Пока баллы только копятся — скоро ими можно будет оплачивать покупки.',
        ],
      },
      {
        h: 'Как стать продавцом?',
        p: [
          'Нажмите «Стать продавцом» в профиле, заполните карточку магазина и загрузите товары. Значок «проверенный магазин» и метку «100% оригинал» ставим после проверки документов. Сейчас размещение бесплатное.',
        ],
      },
      {
        h: 'Остались вопросы?',
        p: ['Напишите нам в Telegram @sevimli_uz — отвечаем быстро и по-человечески.'],
      },
    ],
  },
  uz: {
    title: 'Yordam',
    subtitle: "Eng ko'p beriladigan savollarga javoblar.",
    sections: [
      {
        h: "SEVIMLI — do'konmi?",
        p: [
          "Yo'q. SEVIMLI — Uzum kabi maydon: do'konlar va salonlar bu yerda o'z vitrinalarini ochib, o'zlari sotadi. Biz mahsulot sotmaymiz va yetkazmaymiz — qulay buyurtma xizmati va jonli hamjamiyat beramiz, tekshirilgan do'konlarni esa belgi bilan ajratamiz.",
        ],
      },
      {
        h: 'Men kimdan xarid qilaman va buyurtmaga kim javob beradi?',
        p: [
          "Aniq bir do'kondan — nomi mahsulot kartochkasida va buyurtmada ko'rinadi. Sifat, yetkazib berish va qaytarish uchun do'kon javob beradi. Nizo chiqsa, platforma sotuvchi bilan bog'lanishga yordam beradi va hal bo'lishini kuzatadi.",
        ],
      },
      {
        h: 'Kosmetika original ekaniga qanday ishonch hosil qilaman?',
        p: [
          "«100% original» belgisini kelib chiqishini SEVIMLIga hujjatlar bilan tasdiqlagan do'konlarning mahsulotlari oladi; belgini platforma administratori yoqadi. O'zingiz ham tekshiring: mahsulot kartochkasida yaroqlilik muddati ko'rsatilgan — qabul qilishda uni va quti hamda flakondagi partiya kodini solishtiring.",
        ],
      },
      {
        h: "Nega turli do'konlarda narxlar har xil?",
        p: [
          "Narxni har bir do'kon o'zi belgilaydi — platformada ularni solishtirish qulay. O'ta past narx — hushyor bo'lishga sabab: mahsulot sahifasida sotuvchidan kelib chiqishi haqida so'rang va «100% original» belgisiga e'tibor bering.",
        ],
      },
      {
        h: 'Qanday buyurtma beraman?',
        p: [
          "Mahsulotni savatga qo'shing — katalogdan, qidiruvdan yoki to'g'ridan-to'g'ri hamjamiyatdagi postdan — manzil va to'lov usulini ko'rsating. Buyurtma holati profilda ko'rinadi, yetkazib berish haqida do'kon g'amxo'rlik qiladi.",
        ],
      },
      {
        h: 'Salonga qanday yozilaman?',
        p: [
          "Salon sahifasini oching, xizmat, sana va vaqtni tanlang. Salon yozilishni qo'ng'iroq yoki xabar bilan tasdiqlaydi; yozilish profilda ko'rinadi. Bekor qilish va ko'chirish — salon qoidalari bo'yicha.",
        ],
      },
      {
        h: 'Sodiqlik kartasi qanday ishlaydi?',
        p: [
          "Ballar platformadagi istalgan do'kondagi har bir yakunlangan buyurtma uchun hisoblanadi: har 1 000 so'm uchun 1 ball, daraja esa bonus qo'shadi — +1% (Bronze) dan +5% (Platinum) gacha. Hozircha ballar faqat to'planadi — tez orada ular bilan xaridlar uchun to'lash mumkin bo'ladi.",
        ],
      },
      {
        h: "Qanday sotuvchi bo'laman?",
        p: [
          "Profilda «Sotuvchi bo'lish»ni bosing, do'kon kartochkasini to'ldiring va mahsulotlarni yuklang. «Tekshirilgan do'kon» belgisi va «100% original» belgisini hujjatlar tekshirilgach qo'yamiz. Hozircha joylashtirish bepul.",
        ],
      },
      {
        h: 'Savollar qoldimi?',
        p: ["Telegramda yozing: @sevimli_uz — tez va odamiy javob beramiz."],
      },
    ],
  },
  en: {
    title: 'Help',
    subtitle: 'Answers to the questions we hear most often.',
    sections: [
      {
        h: 'Is SEVIMLI a shop?',
        p: [
          'No. SEVIMLI is a marketplace, like Uzum: shops and salons open their storefronts here and sell directly. We don’t sell or deliver products ourselves. We provide a convenient ordering service and a lively community, and we mark verified shops with a badge.',
        ],
      },
      {
        h: 'Who am I buying from, and who is responsible for my order?',
        p: [
          'A specific shop. Its name is shown on the product card and in your order. The shop is responsible for quality, delivery and returns. If there is a dispute, the platform acts as a mediator: it passes your complaint to the shop and helps you reach an agreement.',
        ],
      },
      {
        h: 'How can I make sure cosmetics are original?',
        p: [
          'The “100% original” mark is given to products from shops that have confirmed the products’ origin to SEVIMLI with documents; the platform administrator turns it on. Check for yourself too: the product card shows the expiry date. When you receive the order, compare it and the batch code on the box and the bottle.',
        ],
      },
      {
        h: 'Why do prices differ between shops?',
        p: [
          'Each shop sets its own prices, and the platform makes them easy to compare. A price that looks too low is a reason to be careful: ask the seller about the product’s origin right on the product page and look for the “100% original” mark.',
        ],
      },
      {
        h: 'How do I place an order?',
        p: [
          'Add a product to your cart from the catalog, from search or straight from a community post, then enter your address and choose how to pay. You can see the order status in your profile, and the shop takes care of delivery.',
        ],
      },
      {
        h: 'How do I book a salon?',
        p: [
          'Open the salon’s page and choose a service, date and time. The salon will confirm your booking by phone or message, and you’ll see it in your profile. Cancellations and changes follow the salon’s rules.',
        ],
      },
      {
        h: 'How does the loyalty card work?',
        p: [
          'You earn points for every completed order from any shop on the platform: 1 point for every 1,000 UZS, plus a level bonus from +1% (Bronze) to +5% (Platinum). For now, points only accumulate; soon you’ll be able to use them to pay for purchases.',
        ],
      },
      {
        h: 'How do I become a seller?',
        p: [
          'Tap “Become a seller” in your profile, fill in your shop details and upload your products. We add the “verified shop” badge and the “100% original” mark after checking your documents. Listing is currently free.',
        ],
      },
      {
        h: 'Still have questions?',
        p: ['Message us on Telegram at @sevimli_uz — we’re happy to help.'],
      },
    ],
  },
}

export default async function HelpPage() {
  const { lang } = await getT()
  const c = content[lang]
  return <InfoArticle title={c.title} subtitle={c.subtitle} sections={c.sections} />
}
