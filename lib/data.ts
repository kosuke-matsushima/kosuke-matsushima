// ---------------------------------------------------------------------------
// lib/data.ts – Single source of truth for all content data
// ---------------------------------------------------------------------------

// ---- Types ----------------------------------------------------------------

export type Project = {
  number: string
  title: string
  englishTitle: string
  description: string
  place: string
  category: string
  team: string
  image: string
  href: string
  slug: string
  body: string[]
}

export type Essay = {
  category: string
  title: string
  description: string
  date: string
  href: string
  slug: string
  image?: string
  body: string[]
}

export type NewsItem = {
  date: string
  title: string
  slug: string
  body: string
}

// ---- Projects -------------------------------------------------------------

export const projects: Project[] = [
  {
    number: '#001',
    slug: 'lonely-planet',
    title: '言葉と出会う、地球この孤独な生命展',
    englishTitle: '言葉と出会う、地球この孤独な生命展',
    description:
      '普段歩いていても気に留めない、いつもそこにある景色。そこにこそ、詩が浮かんでいるかもしれない。"地球、この孤独な生命展" は、参加した全員が、言の葉を介して作品の一部となる、インスタレーション作品。\u3000...',
    place: '2018, Tokyo / 2019, Siem Reap Cambodia',
    category: 'Installation',
    team: 'IZUMO / poetry hack',
    image: '/images/work-001.webp',
    href: '/works/lonely-planet',
    body: [
      '普段歩いていても気に留めない、いつもそこにある景色。そこにこそ、詩が浮かんでいるかもしれない。',
      '"地球、この孤独な生命展" は、参加した全員が、言の葉を介して作品の一部となる、インスタレーション作品。街の中に隠された詩のかけらを探し、それを集めることで一つの作品が完成する。',
      '参加者は街を歩きながら、普段は見過ごしている風景の中に言葉を見出していく。風に揺れる木々、雨上がりの水たまり、夕暮れの光——そこに詩が浮かんでいることに気づく体験を通じて、日常と芸術の境界が溶けていく。',
      '2018年に東京で初開催し、2019年にはカンボジア・シェムリアップでも実施。言語や文化を超えて、人と言葉と場所の関係性を問い直す試みを続けている。',
    ],
  },
  {
    number: '#009',
    slug: 'kami-kotoba',
    title: 'かみとことば',
    englishTitle: 'かみとことば',
    description:
      '芸術家 岡本太郎は、芸術とは生きることそのものだ、と叫んだ。本作品は、３名のアーティストが生命に関する作品を作ることを手放し、生命それ自体が芸術たりえるかに挑んだ、映像作品である。\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000...',
    place: '2022, 逃げBar White Out',
    category: 'Performance',
    team: 'Artists',
    image: '/images/work-009.webp',
    href: '/works/kami-kotoba',
    body: [
      '芸術家 岡本太郎は、芸術とは生きることそのものだ、と叫んだ。',
      '本作品は、３名のアーティストが生命に関する作品を作ることを手放し、生命それ自体が芸術たりえるかに挑んだ、映像作品である。',
      'アーティストたちは、自らの身体と向き合い、呼吸し、対話し、祈る。カメラはその一部始終を記録するが、そこに映し出されるのは「作品」ではなく、「いのちの営み」そのものである。',
      '言葉を超えた場所で、身体と精神が一つになる瞬間を捉えようとした。「かみ」と「ことば」——目に見えないものと、それを形にしようとする人間の営みの間に横たわるものを探る。',
    ],
  },
  {
    number: '#002',
    slug: 'kodou-orchestra',
    title: '生が明滅する、いのちのオーケストラ',
    englishTitle: '生が明滅する、いのちのオーケストラ',
    description:
      '東南アジアで見られる、数千匹のホタルが完全に同期し明滅する現象。この現象から、"ホタルが光り輝くように、人間のいのちも光であったなら" という問いが生まれ、人間の鼓動を光として可視化する営みを始めた。...',
    place: '2020, online',
    category: 'Online workshop',
    team: 'kodou Inc',
    image: '/images/work-002.webp',
    href: '/works/kodou-orchestra',
    body: [
      '東南アジアで見られる、数千匹のホタルが完全に同期し明滅する現象。この現象から、"ホタルが光り輝くように、人間のいのちも光であったなら" という問いが生まれた。',
      '人間の鼓動を光として可視化する営みを始めた。参加者はセンサーを指先につけ、自分の心拍のリズムがリアルタイムで光に変換される体験をする。',
      '暗闇の中、一人ひとりの鼓動が光の点滅として現れ、やがて会場全体がいのちの光で満たされていく。それはまるで、ホタルの群れが同期するように、人間のいのちもまた一つのリズムに向かって共鳴していくかのようだった。',
      'オンラインワークショップとして開催し、画面越しでありながらも、参加者同士のいのちの光が共鳴する体験を実現した。',
    ],
  },
  {
    number: '#003',
    slug: 'globeoflife',
    title: 'Globe of Life. 生命の球体。',
    englishTitle: 'Globe of Life. 生命の球体。',
    description:
      'ヒトの鼓動のリズムをリアルタイムで光の線に変換し、円系に並んだ人々の鼓動の光を、中心の球体に集める、光のインスタレーション。自分と他者、全体との境界が揺らぐ作品である。\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000...',
    place: '2019, Aso / 2021, Nishiaizu ... etc',
    category: 'Installation',
    team: 'kodou Inc',
    image: '/images/work-003.webp',
    href: '/works/globeoflife',
    body: [
      'ヒトの鼓動のリズムをリアルタイムで光の線に変換し、円系に並んだ人々の鼓動の光を、中心の球体に集める、光のインスタレーション。',
      '参加者は円形に着席し、指先のセンサーから心拍データを取得する。そのデータは光の線に変換され、中央に置かれた球体へと伸びていく。一人ひとりの鼓動が、球体の表面で光のパルスとなって明滅する。',
      '自分の鼓動の光が他者の鼓動と混ざり合い、球体の中で一つの大きな光の流れを生み出す。そこでは、自分と他者、個と全体との境界が揺らぐ。',
      '2019年の阿蘇での初開催以来、西会津をはじめ複数の場所で展開。その土地の空気や参加者の息遣いによって、作品は毎回異なる表情を見せる。',
    ],
  },
  {
    number: '#004',
    slug: 'praywithkodou',
    title: '世界中の鼓動を集めた、pray with kodou',
    englishTitle: '世界中の鼓動を集めた、pray with kodou',
    description:
      '日・独・蘭、3カ国116名の鼓動のデータを集め、それをgenerative artとして生成。パフォーマーの身体に投影した。自分のいのちが光の粒子となり、世界の誰かの身体に吸収される芸術体験...',
    place: '2021, online / Germany, Japan, Netherlands',
    category: 'Performance',
    team: 'kodou Inc',
    image: '/images/work-004.webp',
    href: '/works/praywithkodou',
    body: [
      '日・独・蘭、3カ国116名の鼓動のデータを集め、それをgenerative artとして生成。パフォーマーの身体に投影した。',
      '自分のいのちが光の粒子となり、世界の誰かの身体に吸収される芸術体験。国境を越えて集められた116の鼓動は、アルゴリズムによって光の粒子に変換される。',
      'その光はパフォーマーの身体に投影され、踊りとともに空間に拡散していく。鼓動を提供した116名は、自分のいのちの一部が、遠い国の誰かの身体の上で光っていることを知る。',
      'パンデミックによって物理的に分断された世界の中で、いのちの光だけが国境を越えて一つになる——そんな祈りを込めたパフォーマンス作品。',
    ],
  },
  {
    number: '#005',
    slug: 'toyako',
    title: '北海道洞爺湖、静寂と誕生の芸術祭',
    englishTitle: '北海道洞爺湖、静寂と誕生の芸術祭',
    description:
      '静寂と神秘の湖、北海道洞爺湖。大自然の中、芸術体験を通して自然に触れることで、今まで感じ、見ることのできなかった形で、自然と直面する。そのために、コロナ下で少人数限定の芸術祭を開催した。\u3000\u3000\u3000\u3000\u3000\u3000\u3000...',
    place: '2020, toya-lake Hokkaido',
    category: 'Performance',
    team: 'Artists',
    image: '/images/work-005.webp',
    href: '/works/toyako',
    body: [
      '静寂と神秘の湖、北海道洞爺湖。大自然の中、芸術体験を通して自然に触れることで、今まで感じ、見ることのできなかった形で、自然と直面する。',
      'そのために、コロナ下で少人数限定の芸術祭を開催した。洞爺湖の湖畔に立ち、水面に映る空を見つめ、風の音に耳を澄ませる。そこに芸術家たちが作品を添える。',
      '湖の静寂の中で、参加者は自分自身の内側にある「静けさ」に出会う。そして、その静寂の中から生まれてくるものに気づく。それは新しい何かの誕生であり、自然と人間の新しい関係性の始まりでもある。',
      '大規模な芸術祭ではなく、一人ひとりが自然と深く対峙できる場を創ることを目指した。',
    ],
  },
]

// ---- Essays ---------------------------------------------------------------

export const essays: Essay[] = [
  {
    category: 'opinion',
    slug: 'experience_of_creation',
    title: '僕の人生を変えた、創造体験。',
    description:
      '"アーティストとして生きる。作品を創らなきゃ。"4年半前、サハラ砂漠に旅に出た。この時に出た言葉だ。自分でも驚いた。それまで、アーティストになるなんて考えたこともなかった。作品なんて、自分とは関係ない...',
    date: '2021/11/18',
    href: '/column/experience_of_creation',
    image: '/images/essay-01.webp',
    body: [
      '"アーティストとして生きる。作品を創らなきゃ。"',
      '4年半前、サハラ砂漠に旅に出た。この時に出た言葉だ。自分でも驚いた。それまで、アーティストになるなんて考えたこともなかった。作品なんて、自分とは関係ないと思っていた。',
      'でも、砂漠の夜空の下で、満天の星を見上げたとき、何かが変わった。自分の中にずっとあったものが、言葉になって溢れ出した。それは詩だった。',
      '帰国してから、詩を書き続けた。書くことが止められなかった。そして気づいた——自分がずっと探していたものは、科学でも、ビジネスでもなく、この「創る」という行為そのものだったのだと。',
      '創造体験は、人生を変える。それは大げさな話ではなく、誰にでも起こりうることだ。自分の内側にある声に耳を澄ませ、それを形にしようとした瞬間、人生は動き始める。',
    ],
  },
  {
    category: 'kodou',
    slug: 'storyofkodou',
    title: '<kodou> の未来の物語',
    description:
      '人間の鼓動を光に変換する、<kodou> の作品が、プロジェクトに掲載されています。<kodou> は、私の人生のテーマである「生命 / いのち」と「光」が混じり合った芸術表現...',
    date: '2021/11/18',
    href: '/column/storyofkodou',
    image: '/images/essay-02.webp',
    body: [
      '人間の鼓動を光に変換する、<kodou> の作品が、プロジェクトに掲載されています。',
      '<kodou> は、私の人生のテーマである「生命 / いのち」と「光」が混じり合った芸術表現です。人間の心臓の鼓動——それは生まれてから死ぬまで一度も止まることのない、いのちのリズム。',
      'このリズムを光に変換するというアイデアは、東南アジアでホタルの同期現象を見たことから生まれました。数千匹のホタルが一斉に光る様子は、まるで一つの巨大な生命体のようでした。',
      'もし人間のいのちも光であったなら——この問いが <kodou> の出発点です。テクノロジーを用いて鼓動を光に変換し、複数の人々の鼓動が空間の中で共鳴する体験を創り出しています。',
      '<kodou> は今後、より多くの場所、より多くの人々と共に進化していきます。いのちの光が世界中で共鳴する未来を、私は信じています。',
    ],
  },
  {
    category: 'opinion',
    slug: 'study-of-time',
    title: '時間学、始めました。',
    description:
      '時間とは何か。あまりにも当たり前過ぎて、あまりにも身近すぎて、それが何なのか分からないもの、それが時間です。アウグスティヌスに始まり、哲学者、物理学者、脳科学者、生理学者、ありとあらゆる専門家が時間に...',
    date: '2021/11/18',
    href: '/column/study-of-time',
    image: '/images/essay-03.webp',
    body: [
      '時間とは何か。あまりにも当たり前過ぎて、あまりにも身近すぎて、それが何なのか分からないもの、それが時間です。',
      'アウグスティヌスに始まり、哲学者、物理学者、脳科学者、生理学者、ありとあらゆる専門家が時間について考えてきました。しかし、未だに「時間とは何か」という問いに対する決定的な答えは出ていません。',
      '私が時間に興味を持ったのは、鼓動の作品を作る中で「リズム」と「時間」の関係に気づいたからです。鼓動は一定のリズムを刻みますが、そのリズムは常に変化しています。緊張すれば速くなり、リラックスすれば遅くなる。',
      'この主観的な時間の伸び縮み——これこそが、時間の本質に近いのではないかと感じています。物理学が扱う客観的な時間とは別に、私たちの内側には「生きられた時間」がある。',
      '時間学は、この問いを芸術の視点から探求する試みです。作品を通じて、時間の新しい体験を創り出していきたいと思っています。',
    ],
  },
]

// ---- News -----------------------------------------------------------------

export const newsItems: NewsItem[] = [
  {
    date: '2021/11/24',
    title: 'artsticker に作品が掲載されました',
    slug: 'artsticker',
    body: 'artsticker に作品が掲載されました。詳細は artsticker のサイトをご覧ください。',
  },
  {
    date: '2021/11/8',
    title: 'HATSU VENTURE PITCH に登壇しました。',
    slug: 'hatsu-venture-pitch',
    body: 'HATSU VENTURE PITCH に登壇しました。',
  },
  {
    date: '2019/12/1',
    title: '渋谷区100banch GARAGE Program に採択されました',
    slug: '100banch',
    body: '渋谷区100banch GARAGE Program に採択されました。',
  },
]

// ---- Helper functions -----------------------------------------------------

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getEssayBySlug(slug: string): Essay | undefined {
  return essays.find((e) => e.slug === slug)
}

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug)
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug)
}

export function getAllEssaySlugs(): string[] {
  return essays.map((e) => e.slug)
}

export function getAllNewsSlugs(): string[] {
  return newsItems.map((n) => n.slug)
}

// ---- Social URLs ----------------------------------------------------------

export const socialLinks = {
  twitter: 'https://twitter.com/mattsunn',
  instagram: 'https://www.instagram.com/kosuke.matsushima/',
} as const
