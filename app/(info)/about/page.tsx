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
    title: 'О нас',
    subtitle: 'SEVIMLI — маркетплейс и сообщество для женщин Узбекистана.',
    sections: [
      {
        p: [
          'SEVIMLI — это площадка, где магазины и салоны открывают свои витрины, как на Uzum, а покупательницы выбирают их вместе с живым женским сообществом. Мы сами ничего не продаём и не доставляем: каждый товар вы покупаете у конкретного магазина, на каждую услугу записываетесь в конкретный салон. Наша работа — сделать так, чтобы выбирать было удобно, а доверять — безопасно.',
          'Мы выросли из простого наблюдения: миллионы женщин в Узбекистане уже советуются о покупках в группах и чатах — но купить проверенное там нельзя. У сообществ есть доверие, но нет полки; у больших маркетплейсов есть полка, но нет доверия. SEVIMLI сшивает и то, и другое.',
        ],
      },
      {
        h: 'Как это работает',
        p: [
          '- Магазины подключаются к платформе и ведут свои витрины сами: товары, цены, доставка. Проверенные магазины отмечены значком.',
          '- Салоны красоты принимают онлайн-записи через платформу.',
          '- Сообщество — сердце SEVIMLI: отзывы, вопросы и советы девушек. Понравился товар из отзыва — он покупается в один клик прямо из ленты.',
          '- Карта лояльности общая для всех магазинов площадки: баллы за каждый завершённый заказ.',
        ],
      },
      {
        h: 'Что делаем мы как площадка',
        p: [
          '- Проверяем документы магазинов: после проверки магазин получает значок, а товары с подтверждённым происхождением — метку «100% оригинал».',
          '- Рейтинг нельзя купить: отзывы и оценки на площадке не продаются.',
          '- Помогаем покупательнице и магазину договориться, если что-то пошло не так.',
        ],
      },
      {
        h: 'Где мы работаем',
        p: [
          'Стартуем в Ташкенте. Условия доставки каждый магазин указывает сам.',
        ],
      },
    ],
  },
  uz: {
    title: 'Biz haqimizda',
    subtitle: "SEVIMLI — O'zbekiston ayollari uchun marketpleys va hamjamiyat.",
    sections: [
      {
        p: [
          "SEVIMLI — bu do'konlar va salonlar xuddi Uzumdagidek o'z vitrinalarini ochadigan, xaridorlar esa ularni jonli ayollar hamjamiyati bilan birga tanlaydigan maydon. Biz o'zimiz hech narsa sotmaymiz va yetkazmaymiz: har bir mahsulotni aniq bir do'kondan sotib olasiz, har bir xizmatga aniq bir salonga yozilasiz. Bizning ishimiz — tanlashni qulay, ishonishni esa xavfsiz qilish.",
          "Biz oddiy kuzatuvdan boshladik: O'zbekistonda millionlab ayollar xaridlar haqida guruh va chatlarda maslahatlashadi — lekin u yerda ishonchli mahsulotni sotib olib bo'lmaydi. Hamjamiyatlarda ishonch bor, lekin peshtaxta yo'q; yirik marketpleyslerde peshtaxta bor, lekin ishonch yo'q. SEVIMLI ikkalasini birlashtiradi.",
        ],
      },
      {
        h: 'Bu qanday ishlaydi',
        p: [
          "- Do'konlar platformaga ulanadi va vitrinalarini o'zlari yuritadi: mahsulotlar, narxlar, yetkazib berish. Tekshirilgan do'konlar belgi bilan ajratilgan.",
          "- Go'zallik salonlari platforma orqali onlayn yozilishlarni qabul qiladi.",
          "- Hamjamiyat — SEVIMLIning yuragi: qizlarning sharhlari, savollari va maslahatlari. Sharhdagi mahsulot yoqdimi — lentadan bir bosishda sotib olinadi.",
          "- Sodiqlik kartasi platformadagi barcha do'konlar uchun umumiy: har bir yakunlangan buyurtma uchun ball.",
        ],
      },
      {
        h: 'Platforma sifatida biz nima qilamiz',
        p: [
          "- Do'konlar hujjatlarini tekshiramiz: tekshiruvdan so'ng do'kon belgi oladi, kelib chiqishi tasdiqlangan mahsulotlar esa — «100% original» belgisini.",
          "- Reytingni sotib olib bo'lmaydi: platformada sharh va baholar sotilmaydi.",
          "- Biror narsa noto'g'ri ketsa, xaridor va do'konga kelishishga yordam beramiz.",
        ],
      },
      {
        h: 'Qayerda ishlaymiz',
        p: [
          "Toshkentdan boshlaymiz. Yetkazib berish shartlarini har bir do'kon o'zi belgilaydi.",
        ],
      },
    ],
  },
  en: {
    title: 'About us',
    subtitle: 'SEVIMLI is a marketplace and community for women in Uzbekistan.',
    sections: [
      {
        p: [
          'SEVIMLI is a platform where shops and salons open their storefronts, much like on Uzum, and shoppers choose them together with a lively women’s community. We don’t sell or deliver anything ourselves: you buy each product from a specific shop and book each service with a specific salon. Our job is to make choosing easy and trusting safe.',
          'It started with a simple observation: millions of women in Uzbekistan already ask each other for shopping advice in groups and chats, but they can’t buy with confidence there. Communities have the trust but no shelf; big marketplaces have the shelf but no trust. SEVIMLI brings the two together.',
        ],
      },
      {
        h: 'How it works',
        p: [
          '- Shops join the platform and run their own storefronts: products, prices and delivery. Verified shops carry a badge.',
          '- Beauty salons take online bookings through the platform.',
          '- The community is the heart of SEVIMLI: reviews, questions and tips from women. Like a product in a review? Buy it in one tap right from the feed.',
          '- One loyalty card works across all shops on the platform: you earn points for every completed order.',
        ],
      },
      {
        h: 'What we do as a platform',
        p: [
          '- We check shop documents: verified shops get a badge, and products with confirmed origin get the “100% original” mark.',
          '- Ratings can’t be bought: reviews and ratings on the platform are not for sale.',
          '- If something goes wrong, we help the buyer and the shop reach an agreement.',
        ],
      },
      {
        h: 'Where we operate',
        p: ['We are starting in Tashkent. Each shop sets its own delivery terms.'],
      },
    ],
  },
}

export default async function AboutPage() {
  const { lang } = await getT()
  const c = content[lang]
  return <InfoArticle title={c.title} subtitle={c.subtitle} sections={c.sections} />
}
