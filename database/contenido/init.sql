
CREATE TABLE public.ejercicios (
    id integer NOT NULL,
    tema_id integer NOT NULL,
    tipo character(50) NOT NULL,
    orden integer NOT NULL,
    titulo character(150),
    contenido text,
    pregunta text,
    opciones jsonb
);


ALTER TABLE public.ejercicios OWNER TO postgres;

--
-- TOC entry 216 (class 1259 OID 24586)
-- Name: ejercicios_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.ejercicios_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.ejercicios_id_seq OWNER TO postgres;

--
-- TOC entry 3426 (class 0 OID 0)
-- Dependencies: 216
-- Name: ejercicios_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.ejercicios_id_seq OWNED BY public.ejercicios.id;


--
-- TOC entry 215 (class 1259 OID 24578)
-- Name: temas; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.temas (
    id integer NOT NULL,
    titulo character(150) NOT NULL,
    descripcion text,
    orden integer NOT NULL
);


ALTER TABLE public.temas OWNER TO postgres;

--
-- TOC entry 214 (class 1259 OID 24577)
-- Name: temas_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.temas_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.temas_id_seq OWNER TO postgres;

--
-- TOC entry 3427 (class 0 OID 0)
-- Dependencies: 214
-- Name: temas_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.temas_id_seq OWNED BY public.temas.id;


--
-- TOC entry 3269 (class 2604 OID 24590)
-- Name: ejercicios id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ejercicios ALTER COLUMN id SET DEFAULT nextval('public.ejercicios_id_seq'::regclass);


--
-- TOC entry 3268 (class 2604 OID 24581)
-- Name: temas id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.temas ALTER COLUMN id SET DEFAULT nextval('public.temas_id_seq'::regclass);


--
-- TOC entry 3420 (class 0 OID 24587)
-- Dependencies: 217
-- Data for Name: ejercicios; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.ejercicios (id, tema_id, tipo, orden, titulo, contenido, pregunta, opciones) FROM stdin;
\.


--
-- TOC entry 3418 (class 0 OID 24578)
-- Dependencies: 215
-- Data for Name: temas; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.temas (id, titulo, descripcion, orden) FROM stdin;
\.


--
-- TOC entry 3428 (class 0 OID 0)
-- Dependencies: 216
-- Name: ejercicios_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.ejercicios_id_seq', 1, false);


--
-- TOC entry 3429 (class 0 OID 0)
-- Dependencies: 214
-- Name: temas_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.temas_id_seq', 1, false);


--
-- TOC entry 3273 (class 2606 OID 24594)
-- Name: ejercicios PK_ejercicios; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ejercicios
    ADD CONSTRAINT "PK_ejercicios" PRIMARY KEY (id);


--
-- TOC entry 3271 (class 2606 OID 24585)
-- Name: temas PK_id_temas; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.temas
    ADD CONSTRAINT "PK_id_temas" PRIMARY KEY (id);


--
-- TOC entry 3274 (class 2606 OID 24595)
-- Name: ejercicios FK_tema; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ejercicios
    ADD CONSTRAINT "FK_tema" FOREIGN KEY (tema_id) REFERENCES public.temas(id);


