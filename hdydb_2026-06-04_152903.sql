--
-- PostgreSQL database dump
--

\restrict COFoGHuY2astgPnga9ySeSG4si8WGCjl3gmSUufrTMJC9HSgKGWcaRhzDKRvXO9

-- Dumped from database version 17.5
-- Dumped by pg_dump version 17.6

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: Application; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Application" (
    id integer NOT NULL,
    name text NOT NULL,
    icon text NOT NULL,
    "shortDesc" text NOT NULL,
    description text NOT NULL,
    highlights text[],
    stats jsonb,
    image text,
    "isActive" boolean DEFAULT true NOT NULL,
    "order" integer DEFAULT 0 NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Application" OWNER TO postgres;

--
-- Name: Application_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Application_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Application_id_seq" OWNER TO postgres;

--
-- Name: Application_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Application_id_seq" OWNED BY public."Application".id;


--
-- Name: Carousel; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Carousel" (
    id integer NOT NULL,
    tagline text NOT NULL,
    title text NOT NULL,
    description text NOT NULL,
    "buttonText" text NOT NULL,
    "buttonLink" text,
    image text,
    gradient text,
    "order" integer DEFAULT 0 NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Carousel" OWNER TO postgres;

--
-- Name: Carousel_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Carousel_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Carousel_id_seq" OWNER TO postgres;

--
-- Name: Carousel_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Carousel_id_seq" OWNED BY public."Carousel".id;


--
-- Name: CompanyInfo; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."CompanyInfo" (
    id integer NOT NULL,
    key text NOT NULL,
    value text NOT NULL,
    description text,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."CompanyInfo" OWNER TO postgres;

--
-- Name: CompanyInfo_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."CompanyInfo_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."CompanyInfo_id_seq" OWNER TO postgres;

--
-- Name: CompanyInfo_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."CompanyInfo_id_seq" OWNED BY public."CompanyInfo".id;


--
-- Name: Message; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Message" (
    id integer NOT NULL,
    name text NOT NULL,
    company text,
    phone text NOT NULL,
    email text,
    subject text,
    message text NOT NULL,
    "isRead" boolean DEFAULT false NOT NULL,
    reply text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Message" OWNER TO postgres;

--
-- Name: Message_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Message_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Message_id_seq" OWNER TO postgres;

--
-- Name: Message_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Message_id_seq" OWNED BY public."Message".id;


--
-- Name: News; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."News" (
    id integer NOT NULL,
    title text NOT NULL,
    summary text NOT NULL,
    content text[],
    category text NOT NULL,
    author text DEFAULT '汇达云翼'::text NOT NULL,
    image text,
    tags text[],
    "isPublished" boolean DEFAULT true NOT NULL,
    "viewCount" integer DEFAULT 0 NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."News" OWNER TO postgres;

--
-- Name: News_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."News_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."News_id_seq" OWNER TO postgres;

--
-- Name: News_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."News_id_seq" OWNED BY public."News".id;


--
-- Name: Product; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Product" (
    id integer NOT NULL,
    name text NOT NULL,
    category text NOT NULL,
    description text NOT NULL,
    image text,
    specs jsonb,
    features text[],
    "isActive" boolean DEFAULT true NOT NULL,
    "order" integer DEFAULT 0 NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    images text[]
);


ALTER TABLE public."Product" OWNER TO postgres;

--
-- Name: Product_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Product_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Product_id_seq" OWNER TO postgres;

--
-- Name: Product_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Product_id_seq" OWNED BY public."Product".id;


--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO postgres;

--
-- Name: Application id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Application" ALTER COLUMN id SET DEFAULT nextval('public."Application_id_seq"'::regclass);


--
-- Name: Carousel id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Carousel" ALTER COLUMN id SET DEFAULT nextval('public."Carousel_id_seq"'::regclass);


--
-- Name: CompanyInfo id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."CompanyInfo" ALTER COLUMN id SET DEFAULT nextval('public."CompanyInfo_id_seq"'::regclass);


--
-- Name: Message id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Message" ALTER COLUMN id SET DEFAULT nextval('public."Message_id_seq"'::regclass);


--
-- Name: News id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."News" ALTER COLUMN id SET DEFAULT nextval('public."News_id_seq"'::regclass);


--
-- Name: Product id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Product" ALTER COLUMN id SET DEFAULT nextval('public."Product_id_seq"'::regclass);


--
-- Data for Name: Application; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Application" (id, name, icon, "shortDesc", description, highlights, stats, image, "isActive", "order", "createdAt", "updatedAt") FROM stdin;
13	航空领域	Plane	为军用和民用航空提供高性能管路系统解决方案	为军用和民用航空提供高性能管路系统解决方案，包括飞机发动机管路、液压系统、燃油系统等核心部件。	{50+机型适配,1000+装机数量,主机厂认证,全生命周期服务}	{"machines": 50, "partners": 20, "projects": 100, "installed": 1000}	https://picsum.photos/seed/aviation1/800/450	t	1	2026-05-25 00:13:03.643	2026-05-25 00:13:03.643
14	航天领域	Rocket	为运载火箭、卫星等航天装备提供精密管路系统	为运载火箭、卫星等航天装备提供精密管路系统，确保极端环境下的可靠运行。	{20+火箭型号,50+卫星项目,航天级认证,高可靠性保障}	{"rockets": 20, "missions": 80, "satellites": 50, "successRate": "99.8%"}	https://picsum.photos/seed/space1/800/450	t	2	2026-05-25 00:13:03.643	2026-05-25 00:13:03.643
15	船舶领域	Ship	为各类船舶提供可靠的管路系统解决方案	为各类船舶提供可靠的管路系统解决方案，包括动力系统、液压系统、消防系统等。	{30+船型适配,200+服务船舶,船级社认证,海洋环境设计}	{"regions": 10, "vessels": 200, "shipTypes": 30, "certifications": 5}	https://picsum.photos/seed/ship1/800/450	t	3	2026-05-25 00:13:03.643	2026-05-25 00:13:03.643
16	工业领域	Factory	拓展应用至工业制造领域，提供定制化解决方案	拓展应用至轨道交通、新能源等工业领域，提供定制化管路系统解决方案。	{50+配套企业,100+产品型号,定制化服务,快速响应}	{"products": 100, "solutions": 80, "enterprises": 50, "responseTime": "24h"}	https://picsum.photos/seed/industry1/800/450	t	4	2026-05-25 00:13:03.643	2026-05-25 00:13:03.643
\.


--
-- Data for Name: Carousel; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Carousel" (id, tagline, title, description, "buttonText", "buttonLink", image, gradient, "order", "isActive", "createdAt", "updatedAt") FROM stdin;
10	航空航天管路系统领导者	铸就精密品质，助力国之重器	苏州汇达云翼航空科技专注于航空、航天、船舶领域管路系统研发，为国家重大装备提供核心零部件支持。	探索产品	/products	https://picsum.photos/seed/slide1/1920/1080	linear-gradient(135deg, #0A1628 0%, #1E3A5F 50%, #0A1628 100%)	1	t	2026-05-25 00:13:03.625	2026-05-25 00:13:03.625
11	填补国内技术空白	第三代航空柔性接头	采用先进材料和工艺制造，各项性能指标达到国际先进水平，填补国内技术空白。	了解详情	/products	https://picsum.photos/seed/slide2/1920/1080	linear-gradient(135deg, #0A1628 0%, #2D4A6F 50%, #0A1628 100%)	2	t	2026-05-25 00:13:03.625	2026-05-25 00:13:03.625
12	专业可靠解决方案	轴向永久性挤压接头	创新设计的永久性挤压技术，确保管路连接的可靠性和持久性，广泛应用于航空航天领域。	了解更多	/products	https://picsum.photos/seed/slide3/1920/1080	linear-gradient(135deg, #0A1628 0%, #1E3A5F 50%, #0A1628 100%)	3	t	2026-05-25 00:13:03.625	2026-05-25 00:13:03.625
\.


--
-- Data for Name: CompanyInfo; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."CompanyInfo" (id, key, value, description, "updatedAt") FROM stdin;
31	companyName	苏州汇达云翼航空科技有限公司	\N	2026-05-25 00:13:03.65
32	companyShortName	汇达云翼	\N	2026-05-25 00:13:03.65
33	address	江苏省苏州市工业园区金鸡湖大道999号	\N	2026-05-25 00:13:03.65
34	phone	0512-8888-8888	\N	2026-05-25 00:13:03.65
35	phone2	0512-6666-6666	\N	2026-05-25 00:13:03.65
36	email	contact@hdyysky.com	\N	2026-05-25 00:13:03.65
37	salesEmail	sales@hdyysky.com	\N	2026-05-25 00:13:03.65
38	workingHours	周一至周五 8:30-17:30	\N	2026-05-25 00:13:03.65
39	workingHoursWeekend	周六 9:00-12:00	\N	2026-05-25 00:13:03.65
40	description	苏州汇达云翼航空科技有限公司专注于航空、航天、船舶领域管路系统及附件的研发、生产、测试和销售。公司拥有完善的柔性接头与永久性挤压接头加工和装配产线，质量检测线以及各类管接头测试台等设施。	\N	2026-05-25 00:13:03.65
\.


--
-- Data for Name: Message; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Message" (id, name, company, phone, email, subject, message, "isRead", reply, "createdAt", "updatedAt") FROM stdin;
8	李四	航天研究院	13900139000	lisi@example.com	商务合作	我们正在寻找可靠的管路系统供应商，希望能与贵公司合作。	t	\N	2026-05-25 00:13:03.652	2026-05-25 00:13:03.652
7	张三	航空科技有限公司	13800138000	zhangsan@example.com	产品咨询	我想了解贵公司的第三代航空柔性接头产品，请问有详细的技术参数吗？	t	\N	2026-05-25 00:13:03.652	2026-05-25 00:19:47.673
12	CHOWROGGER		13399339393	roggerchow@aliyun.com	service	asdfasdfadsfasdfasdfasdfasdfasdfasdfa	t	\N	2026-05-25 00:20:47.514	2026-05-25 00:21:19.345
11	CHOWROGGER		13399339393	roggerchow@aliyun.com	product	asdfasdfasfdasdfasdfasdfasdfa	t	\N	2026-05-25 00:19:58.24	2026-05-25 00:21:22.83
10	CHOWROGGER		13399339393	roggerchow@aliyun.com	other	sdfasfasfasdfadsfasdfasdfas	t	\N	2026-05-25 00:13:40.518	2026-05-25 00:21:25.495
9	王五		13700137000		售后服务	请问轴向永久性挤压接头的使用寿命是多久？	t	\N	2026-05-25 00:13:03.652	2026-05-25 00:21:27.332
13	CHOWROGGER		13399339393	roggerchow@aliyun.com	cooperation	asdfasdfasdfasdfasdfasdfasdfasdfasdfsadf	t	\N	2026-05-25 00:22:38.782	2026-05-25 00:22:54.568
14	aadfasfasf	adsfasdfasdf	13399339393	roggerchow@aliyun.com	other	asdfasdfsadfasdfasdfasdfasdfasdfasdfas	t	\N	2026-05-25 00:23:12.342	2026-05-25 00:23:51.52
15	CHOWROGGER		13399339393	roggerchow@aliyun.com	cooperation	asdfasdfasdfasdfasdfasdfasdfasfasdf	t	\N	2026-05-25 00:25:32.128	2026-05-25 00:26:59.952
16	CHOWROGGER		13399339393	roggerchow@aliyun.com	cooperation	asdfasdfasfasdfasdfasdfasdfasdfasfasdfasdf	t	\N	2026-05-25 00:29:45.34	2026-05-25 00:33:48.655
\.


--
-- Data for Name: News; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."News" (id, title, summary, content, category, author, image, tags, "isPublished", "viewCount", "createdAt", "updatedAt") FROM stdin;
20	公司通过AS9100航空航天质量管理体系认证	公司顺利通过AS9100航空航天质量管理体系认证，标志着公司质量管理水平达到国际标准。	{AS9100是航空航天领域最严格的质量管理体系标准，涵盖了产品设计、生产、检验等全流程。,公司经过半年多的准备和整改，顺利通过认证审核，获得了进入国际航空航天供应链的通行证。,此次认证的通过，将进一步提升公司的市场竞争力，为公司开拓国际市场奠定坚实基础。}	荣誉资质	汇达云翼	https://picsum.photos/seed/news2/400/250	{认证,质量}	t	856	2026-05-25 00:13:03.648	2026-05-25 00:13:03.648
19	公司成功研发第三代航空柔性接头	经过多年研发，公司成功推出第三代航空柔性接头产品，填补国内技术空白。该产品采用新型材料和先进工艺制造，各项性能指标达到国际先进水平。	{第三代航空柔性接头是公司自主研发的核心产品，经过三年的技术攻关，成功突破多项关键技术瓶颈。,产品采用特殊合金材料，具备优异的耐腐蚀性和耐高温性能，适用于航空发动机等严苛环境。,该产品已通过多家主机厂的验证测试，即将批量投入使用，有望打破国外技术垄断。}	公司动态	汇达云翼	https://picsum.photos/seed/news1/400/250	{技术创新,产品研发}	t	1237	2026-05-25 00:13:03.648	2026-05-25 05:33:11.878
21	参加2024中国国际航空航天博览会	公司将参加2024年中国国际航空航天博览会，展示最新研发的航空管路系统产品。	{2024年中国国际航空航天博览会将于11月在珠海举行，这是亚洲规模最大的航空航天展览会。,公司将在展会上展示第三代航空柔性接头、轴向永久性挤压接头等核心产品。,届时，公司技术团队将现场解答客户咨询，欢迎各界朋友莅临参观指导。}	展会活动	汇达云翼	https://picsum.photos/seed/news3/400/250	{展会,活动}	t	623	2026-05-25 00:13:03.648	2026-05-25 00:13:03.648
22	荣获"江苏省高新技术企业"称号	公司被认定为江苏省高新技术企业，这是对公司科技创新能力的高度认可。	{经过严格的评审，公司凭借在航空航天领域的技术创新和研发投入，成功获得高新技术企业认定。,高新技术企业称号的获得，将有助于公司享受相关税收优惠政策，进一步加大研发投入。,公司将继续坚持科技创新，不断提升核心竞争力，为航空航天事业发展做出更大贡献。}	荣誉资质	汇达云翼	https://picsum.photos/seed/news4/400/250	{荣誉,科技}	t	542	2026-05-25 00:13:03.648	2026-05-25 00:13:03.648
23	航空航天管路系统技术研讨会成功举办	公司成功举办航空航天管路系统技术研讨会，业内专家齐聚一堂，共同探讨行业发展趋势。	{本次研讨会邀请了国内航空航天领域的知名专家和企业代表，就管路系统技术发展进行了深入交流。,公司技术总监在会上分享了第三代航空柔性接头的研发历程和技术特点，获得了与会专家的高度评价。,研讨会的成功举办，加强了行业间的技术交流与合作，为公司技术创新注入了新的动力。}	行业新闻	汇达云翼	https://picsum.photos/seed/news5/400/250	{研讨会,技术交流}	t	428	2026-05-25 00:13:03.648	2026-05-25 00:13:03.648
24	与XX航空发动机公司签署战略合作协议	公司与XX航空发动机公司签署战略合作协议，双方将在航空管路系统领域开展深度合作。	{根据协议，公司将为XX航空发动机公司提供第三代航空柔性接头等核心零部件供应服务。,此次合作标志着公司产品成功进入国内主流航空发动机供应链，具有里程碑意义。,双方将在技术研发、产品配套等方面展开深度合作，共同推动航空发动机产业发展。}	公司动态	汇达云翼	https://picsum.photos/seed/news6/400/250	{合作,战略}	t	735	2026-05-25 00:13:03.648	2026-05-25 00:13:03.648
\.


--
-- Data for Name: Product; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Product" (id, name, category, description, image, specs, features, "isActive", "order", "createdAt", "updatedAt", images) FROM stdin;
19	第三代航空柔性接头	核心产品	采用新型材料和先进工艺制造，具备优异的柔性连接性能，适用于航空发动机管路系统。	https://picsum.photos/seed/product1/400/300	[{"label": "工作压力", "value": "最高35MPa"}, {"label": "工作温度", "value": "-55°C ~ 260°C"}, {"label": "弯曲角度", "value": "±45°"}, {"label": "疲劳寿命", "value": "100万次"}]	{耐高压,耐腐蚀,轻量化,长寿命}	t	1	2026-05-25 00:13:03.629	2026-05-25 00:13:03.629	\N
20	轴向永久性挤压接头	核心产品	创新设计的永久性挤压技术，确保管路连接的可靠性和持久性，无需定期维护。	https://picsum.photos/seed/product2/400/300	[{"label": "工作压力", "value": "最高40MPa"}, {"label": "工作温度", "value": "-60°C ~ 300°C"}, {"label": "连接方式", "value": "永久性挤压"}, {"label": "适用管径", "value": "6mm ~ 50mm"}]	{永久连接,高强度,防泄漏,免维护}	t	2	2026-05-25 00:13:03.629	2026-05-25 00:13:03.629	\N
21	航空液压管夹	管路附件	精密设计的航空级管夹，提供可靠的管路固定解决方案，适用于各类航空液压系统。	https://picsum.photos/seed/product3/400/300	[{"label": "材质", "value": "铝合金/不锈钢"}, {"label": "表面处理", "value": "阳极氧化"}, {"label": "适用管径", "value": "4mm ~ 38mm"}, {"label": "承载能力", "value": "150kg"}]	{航空级,轻量化,抗震,防腐}	t	3	2026-05-25 00:13:03.629	2026-05-25 00:13:03.629	\N
22	高压软管总成	管路附件	高性能高压软管，满足航空航天领域严苛的液压系统要求，具备优异的耐压性能。	https://picsum.photos/seed/product4/400/300	[{"label": "工作压力", "value": "最高60MPa"}, {"label": "工作温度", "value": "-40°C ~ 121°C"}, {"label": "内层材料", "value": "丁腈橡胶"}, {"label": "外层材料", "value": "聚酰胺"}]	{高压,耐油,耐高温,抗疲劳}	t	4	2026-05-25 00:13:03.629	2026-05-25 00:13:03.629	\N
23	挤压机设备	设备服务	自主研发的专业挤压设备，用于永久性挤压接头的安装，操作简便，性能稳定。	https://picsum.photos/seed/equipment1/400/300	[{"label": "型号", "value": "HYJY-EX-50"}, {"label": "最大挤压力", "value": "50吨"}, {"label": "适用管径", "value": "6mm ~ 50mm"}, {"label": "电源", "value": "380V/50Hz"}]	{高精度,高效率,易操作,稳定性强}	t	5	2026-05-25 00:13:03.629	2026-05-25 00:13:03.629	\N
24	管路测试台	设备服务	专业的管路测试设备，用于管路系统的压力测试、泄漏检测等质量检验。	https://picsum.photos/seed/equipment2/400/300	[{"label": "测试压力", "value": "0 ~ 100MPa"}, {"label": "精度等级", "value": "0.5级"}, {"label": "测试介质", "value": "液压油/水"}, {"label": "数据记录", "value": "自动记录"}]	{高精度,自动化,数据化,可靠性高}	t	6	2026-05-25 00:13:03.629	2026-05-25 00:13:03.629	\N
25	HDYY-10SR	维修产品	HDYY® 管件，型号“SR”（直管维修管件）用于两根管道之间的直管连接。由于缺少止动杆，可以在整个管道上移动管件进行维修。\n\n该配件总共由三个预组装组件组成；一个基体和两个压环。可以订购钢 1.0570 + 镀锌 (AISI 1024) 或不锈钢 1.4404 (AISI 316L) 的压接件。	/uploads/1780551180713-rxk3aw3mn.jpg	[{"label": "产品概述", "value": "<p><img src=\\"http://localhost:3000/uploads/1779683817491-xobxcyzc4.jpg\\" alt=\\"\\" data-href=\\"\\" style=\\"width: 665.00px;height: 367.30px;\\"/></p><p style=\\"text-align: start;\\">苏州汇达云翼航空科技有限公司专注于航空、航天、船舶领域管路系统及附件的研发、生产、测试和销售。公司拥有完善的柔性接头与永久性挤压接头加工和装配产线，质量检测线以及各类管接头测试台等设施。</p><p style=\\"text-align: start;\\">我们的产品采用先进的材料和工艺制造，各项性能指标达到国际先进水平，广泛应用于各类高端装备领域。</p><p style=\\"text-align: start;\\"><img src=\\"http://localhost:3000/uploads/1779683847957-1f4wx0e80.jpg\\" alt=\\"\\" data-href=\\"\\" style=\\"width: 619.00px;height: 460.81px;\\"></p><p><br></p>"}, {"label": "产品特性", "value": "<h3>技术规格</h3><p style=\\"text-align: left;\\"><span style=\\"background-color: transparent;\\">由于具有不同的尺寸（直径）、高温和压力范围以及抗振性和耐火性，HAELOK? 连接系统提供了广泛的应用。</span></p><ul><li style=\\"text-align: justify;\\">温度范围从 -55°C 到 +400°C（XX 为 -190°C）</li><li style=\\"text-align: justify;\\">标称压力高达 600 巴</li><li style=\\"text-align: justify;\\"><span style=\\"background-color: transparent; font-size: 14px;\\">适用于尺寸为– EN ISO 10216-5 / 10217-7 EN ISO 1127</span>– EN 10220, ASTM A213 A268 A269 和 weitere的无缝管和焊管</li><li style=\\"text-align: justify;\\">管道直径从?10 到 ?114.3 mm</li><li style=\\"text-align: justify;\\">通过 IACS、DNV-GL、Bureau Veritas 和 Lloyd's Register 认证</li></ul>"}, {"label": "产品参数", "value": "<table style=\\"width: 100%;\\"><tbody><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">d</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"142.33333333333334\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">货号</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"38.33333333333333\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">p</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">l</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">e</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">z</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">重量（克）</span></td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">1/4″</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"163.33333333333334\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">HDYY-10SR-13-CC</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"38.33333333333333\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">3/8″</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"13\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">HDYY-10SR-17-CC</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"38.33333333333333\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">20</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"13\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">HDYY-10SR-20-CC</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"38.33333333333333\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">1/2″</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"13\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">HDYY-10SR-21-CC</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"38.33333333333333\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">25</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"13\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">HDYY-10SR-25-CC</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"38.33333333333333\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">3/4″</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"13\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">HDYY-10SR-26-CC</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"38.33333333333333\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">28</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"13\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">HDYY-10SR-28-CC</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"38.33333333333333\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">1″</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"13\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">HDYY-10SR-33-CC</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"38.33333333333333\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">1 1/4″</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"13\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">HDYY-10SR-42-CC</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"38.33333333333333\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">1 1/2″</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"13\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">HDYY-10SR-48-CC</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"38.33333333333333\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">2″</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"13\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">HDYY-10SR-60-CC</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"38.33333333333333\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">2 1/2″</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"13\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">HDYY-10SR-76-CC</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"38.33333333333333\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">3″</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"13\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">HDYY-10SR-88-CC</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"38.33333333333333\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">4″</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"13\\" style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">HDYY-10SR-114-CC</span></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"38.33333333333333\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\"></td></tr></tbody></table><p><br></p><p><br></p>"}]	{抗振性，耐火性}	t	0	2026-05-25 01:10:27.959	2026-06-04 05:33:01.943	{}
26	弯曲管 – HDYY-10BP90	核心产品	HDYY®接头，类型“BP90”（弯曲管），用于两个管道之间的连接，角度为90°。管子弯曲以保证更好的流量，并可以补充所有HAELOK®接头。	/uploads/1780551171336-9phjlqu9b.jpg	[{"label": "产品概述", "value": "<p style=\\"text-align: center;\\">HDYY®接头，类型“BP90”（弯曲管），用于两个管道之间的连接，角度为90°。管子弯曲以保证更好的流量，并可以补充所有HAELOK®接头。</p><p style=\\"text-align: center;\\">文章总共由一根管子组成。压接头可订购钢 1.0570 + 镀锌 （AISI 1024） 或不锈钢 1.4404 （AISI 316L）。</p><p style=\\"text-align: center;\\">弯曲管90°可以交付您想要的尺寸，半径和壁厚。</p><p style=\\"text-align: center;\\"><span style=\\"background-color: transparent;\\">HDYY®产品代码</span>HDYY – 10BP90 – 21 – XX</p><p style=\\"text-align: center;\\"><img src=\\"http://localhost:3000/uploads/1779689266498-7228qi7ag.jpg\\" alt=\\"\\" data-href=\\"\\" style=\\"\\"></p>"}, {"label": "产品特性", "value": "<h4><span style=\\"color: rgb(85, 85, 85); background-color: rgb(245, 245, 245); font-size: 12px;\\">技术规格</span></h4><ul><li style=\\"text-align: left;\\">由于具有不同的尺寸（直径）、高温和压力范围以及振动和耐火性，HAELOK?连接系统提供了广泛的应用。</li><li style=\\"text-align: left;\\">温度范围从-55°C到+ 400°C（XX为-190°C）</li><li style=\\"text-align: left;\\">公称压力高达 600 bar</li><li style=\\"text-align: left;\\">适用于尺寸为EN ISO 10216-5 / 10217-7 EN ISO 1127– EN 10220、ASTM A213 A268 A269 和 weitere 的无缝管和焊管</li><li style=\\"text-align: left;\\">管道直径从<span style=\\"color: rgb(102, 102, 102); background-color: rgb(255, 255, 255); font-size: 14px;\\">?</span>10到<span style=\\"color: rgb(102, 102, 102); background-color: rgb(255, 255, 255); font-size: 14px;\\">?</span>114.3 mm</li><li style=\\"text-align: left;\\">通过IACS、DNV-GL、必维国际检验集团和劳氏船级社认证</li></ul>"}, {"label": "产品参数", "value": "<table style=\\"width: 100%; text-align: center;\\"><tbody><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">d</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">文章编号</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">r</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">s</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">e</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">w</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">l</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">重量（g）</td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">1 1/4″</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">HDYY-10BP90-42-CC</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">85</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">3,2</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">42</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">100</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">185</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">600</td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">1 1/2″</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">HDYY-10BP90-48-CC</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">100</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">3,2</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">42</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">100</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">200</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">1000</td></tr><tr><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">2″</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">HDYY-10BP90-60-CC</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">120</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">3,6</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">42</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">100</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">220</td><td colspan=\\"1\\" rowspan=\\"1\\" width=\\"auto\\" style=\\"text-align: center;\\">1600</td></tr></tbody></table><p><br></p>"}]	{弯曲管90°可以交付您想要的尺寸，半径和壁厚}	t	0	2026-05-25 06:07:02.017	2026-06-04 05:32:53.25	{}
\.


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
a1181ce0-7b1d-4405-b8ea-b8f3db28ee38	7f4b350488fd91ba7602f4e3df0bf05c4bfb7c43dd614dfd0dc1c287bd1da0c5	2026-05-24 15:26:05.024211+08	20260524072604_init	\N	\N	2026-05-24 15:26:04.963928+08	1
b4710c82-f930-4938-bccc-fc01bd776626	5409f8cad072fe2948c548c098903b62b0e6b1f86587ddd023e2094510b464a1	2026-05-25 08:44:36.632784+08	20260525004436_add_product_images	\N	\N	2026-05-25 08:44:36.619072+08	1
\.


--
-- Name: Application_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Application_id_seq"', 16, true);


--
-- Name: Carousel_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Carousel_id_seq"', 12, true);


--
-- Name: CompanyInfo_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."CompanyInfo_id_seq"', 40, true);


--
-- Name: Message_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Message_id_seq"', 16, true);


--
-- Name: News_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."News_id_seq"', 24, true);


--
-- Name: Product_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Product_id_seq"', 26, true);


--
-- Name: Application Application_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Application"
    ADD CONSTRAINT "Application_pkey" PRIMARY KEY (id);


--
-- Name: Carousel Carousel_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Carousel"
    ADD CONSTRAINT "Carousel_pkey" PRIMARY KEY (id);


--
-- Name: CompanyInfo CompanyInfo_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."CompanyInfo"
    ADD CONSTRAINT "CompanyInfo_pkey" PRIMARY KEY (id);


--
-- Name: Message Message_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Message"
    ADD CONSTRAINT "Message_pkey" PRIMARY KEY (id);


--
-- Name: News News_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."News"
    ADD CONSTRAINT "News_pkey" PRIMARY KEY (id);


--
-- Name: Product Product_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Product"
    ADD CONSTRAINT "Product_pkey" PRIMARY KEY (id);


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: CompanyInfo_key_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "CompanyInfo_key_key" ON public."CompanyInfo" USING btree (key);


--
-- PostgreSQL database dump complete
--

\unrestrict COFoGHuY2astgPnga9ySeSG4si8WGCjl3gmSUufrTMJC9HSgKGWcaRhzDKRvXO9

