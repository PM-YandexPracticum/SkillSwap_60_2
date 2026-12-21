import type { TeamMember } from './types';
import avatar1 from '@/shared/assets/images/aboutPage/sirotin_artem.jpg';
import avatar2 from '@/shared/assets/images/aboutPage/elmira_magomedova.jpg';
import avatar3 from '@/shared/assets/images/aboutPage/dariia_medvedkova.jpg';
import avatar4 from '@/shared/assets/images/aboutPage/andrey_pletnev.jpg';
import avatar5 from '@/shared/assets/images/aboutPage/smirnova_mariia.jpg';
import avatar6 from '@/shared/assets/images/aboutPage/sokolova_arina.jpg';
import avatar7 from '@/shared/assets/images/aboutPage/demchenko_kseniya.jpg';
import avatar8 from '@/shared/assets/images/aboutPage/anastasiya_lavrinovich.jpg';
import avatar9 from '@/shared/assets/images/aboutPage/korchagin_nikita.jpg';
import avatar10 from '@/shared/assets/images/aboutPage/blinov_maxim.jpg';
import avatar11 from '@/shared/assets/images/aboutPage/lomovskoy_andrey.jpg';
import avatar12 from '@/shared/assets/images/aboutPage/marat_muhametgaliev.jpg';

export const teamMembersMock: TeamMember[] = [
  {
    id: 1,
    name: 'Сиротин Артём',
    role: 'Тимлид',
    about: 'Окончил бакалавр МИЭМ НИУ ВШЭ по направлению "Информатика и вычислительная техника". На данный момент в поисках работы в бигтехе, параллельно работаю над разными проектами. В фронтенд пришел из-за интереса разрабатывать визуальные части проекта, нравится быть ближе к пользователю. В данном проекте выступаю в роли тимлида, декомпозирую задачи, проверяю выполненные задачи разработчиков, а также сам выполняю некоторые задачи.',
    avatar: avatar1,
    githubUrl: 'https://github.com/Gran1d',
  },
  {
    id: 2,
    name: 'Магомедова Эльмира',
    role: 'Помощник тимлида',
    about: 'Бакалавр по специальности «Юриспруденция», уголовный профиль, но решила реализовать себя в мире фронтенд-разработки. В проекте отвечаю за декомпозицию макета, создание задач и проведение код-ревью. Главная задача - разгружать тимлида и следить за тем, чтобы код оставался работоспособным.',
    avatar: avatar2,
    githubUrl: 'https://github.com/Me-lmra',
  },
  {
    id: 3,
    name: 'Медведкова Дария',
    role: 'Разработчик',
    about: 'Я инженер-программист с опытом работы в сфере связи. Стремлюсь  к переходу во  фронтенд-разработку, так как хочу работать с более наглядными проектами. В рамках данного проекта  отвечаю за реализацию поставленных задач.',
    avatar: avatar3,
    githubUrl: 'https://github.com/MedvedkovaDariia',
  },
  {
    id: 4,
    name: 'Плетнёв Андрей',
    role: 'Разработчик',
    about: 'По профессии электрогазосварщик, но сейчас осваиваю фронтенд-разработку и хочу развиваться в IT.  В рамках проекта  отвечаю за реализацию поставленных задач. Стараюсь писать чистый и переиспользуемый код.',
    avatar: avatar4,
    githubUrl: 'https://github.com/Andreypix284',
  },
  {
    id: 5,
    name: 'Смирнова Мария',
    role: 'Разработчик',
    about: 'Магистрант по направлению "Молекулярная и клеточная биотехнология". На данный момент работаю технологом по внедрению в Роспотребнадзоре. В фронтенд-разработку пришла из-за интереса к профессии и мечтаний об удаленке. В данном проекте реализовала множество различных поставленных задач.',
    avatar: avatar5,
    githubUrl: 'https://github.com/ChumaBubonnaya',
  },
  {
    id: 6,
    name: 'Соколова Арина',
    role: 'Разработчик',
    about: 'Инженер-энергетик, имею степень магистра. Сейчас работаю по специальности, но решила сменить профессиональное направление. Хочу развиваться в IT и получить возможность работать из любой точки мира. Выполнила ряд задач, необходимых для реализации проекта.',
    avatar: avatar6,
    githubUrl: 'https://github.com/SklvAri',
  },
  {
    id: 7,
    name: 'Демченко Ксения',
    role: 'Разработчик',
    about: 'По основной профессии экономист. После окончания бакалавриата и магистратуры решила уйти в айти. На данный момент больше 5 лет работаю в компании Webis Group на позиции фулл-стек разработчика. Прохожу курс для расширения своих навыков. В проекте нравится работать с вёрсткой и компонентами.',
    avatar: avatar7,
    githubUrl: 'https://github.com/Kserofiya',
  },
  {
    id: 8,
    name: 'Лавринович Анастасия',
    role: 'Разработчик',
    about: 'Заканчиваю бакалавриат по специальности «Математик-программист». Увлеклась фронтенд-разработкой и решила углубиться в неё, чтобы в дальнейшем развиваться в этом направлении. В проекте отвечаю за реализацию поставленных задач и компонентов интерфейса.',
    avatar: avatar8,
    githubUrl: 'https://github.com/bublick-mex',
  },
  {
    id: 9,
    name: 'Корчагин Никита',
    role: 'Разработчик',
    about: 'Занимаюсь фронтендом из интереса. В свободное время делаю небольшие сайты, пробую новое и заодно осваиваю полезный навык.',
    avatar: avatar9,
    githubUrl: 'https://t.me/nightmxree',
  },
  {
    id: 10,
    name: 'Блинов Максим',
    role: 'Разработчик',
    about: 'Учусь на  бакалавриате по специальности «Информационные системы и технологии». В свободное время занимаюсь спортом и изучением чего-то нового. В проекте отвечаю за реализацию поставленных задач.',
    avatar: avatar10,
    githubUrl: 'https://github.com/ch1nasski',
  },
  {
    id: 11,
    name: 'Ломовской Андрей',
    role: 'Разработчик',
    about: 'Сижу на стуле, нажимаю какие-то кнопочки и зарабатываю деньги. Люблю чай и кофе, и печеньки. Играю в доту и в кс2. Могу быть недоступен из-за множества дел, но пытаюсь найти благоразумие и не сойти с ума. Вроде бы всё. А, ну если меня искать, то ищите в пк клубе :)',
    avatar: avatar11,
    githubUrl: 'https://github.com/AndreyAlexsandrovich',
  },
  {
    id: 12,
    name: 'Мухаметгалиев Марат',
    role: 'Разработчик',
    about: 'По специальности «Организация перевозок и управление на транспорте (по видам)». Стараюсь пробовать себя в IT, надеюсь получится реализовать себя в этой сфере. В проекте выполняю поставленные задачи.',
    avatar: avatar12,
    githubUrl: 'https://github.com/maratmuhametgaliev1-hue',
  },
];
