-- Şirket Doktoru paneli — veritabanı şeması
-- Supabase SQL Editor'a yapıştırıp çalıştırın. Tekrar çalıştırmak
-- güvenlidir. `epcmerkezim` projesinde durur, bütün tablolar `sd_`
-- önekiyle ayrılır; diğer ürünün tablolarına dokunmaz.
--
-- Satır bazlı güvenlik açık ve HİÇBİR politika tanımlı değil: anon ve
-- authenticated roller ne okur ne yazar. Tek yol, sunucudaki servis
-- rolü anahtarıdır; onu da yalnızca oturumu doğrulanmış panel kullanır.
--
-- Kayıtlar (firma verisi, çözüm bankası) bu depoda DURMAZ: depo herkese
-- açık. Veri `scripts/sirket-doktoru-aktar.mjs` ile ayrıca taşınır.

-- Çözümler, göstergeler, evreler, teşhis soruları ve yayınlanan vitrin.
create table if not exists public.sd_bilgi (
  ad          text primary key,
  veri        jsonb not null,
  guncelleme  timestamptz not null default now()
);

create table if not exists public.sd_firmalar (
  id          text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  veri        jsonb not null,
  guncelleme  timestamptz not null default now()
);

create table if not exists public.sd_isler (
  firma       text not null references public.sd_firmalar (id),
  id          text not null,
  veri        jsonb not null,
  guncelleme  timestamptz not null default now(),
  primary key (firma, id)
);

create table if not exists public.sd_olcumler (
  sira        bigint generated always as identity primary key,
  firma       text not null references public.sd_firmalar (id),
  tarih       date not null,
  gosterge    text not null,
  deger       double precision not null,
  guven       text not null check (guven in ('olcum', 'beyan', 'tahmin')),
  kaynak      text not null check (btrim(kaynak) <> ''),
  -- 'not' SQL'de ayrılmış kelime.
  aciklama    text not null default ''
);
create index if not exists sd_olcumler_firma_tarih_idx
  on public.sd_olcumler (firma, tarih, sira);

create table if not exists public.sd_dersler (
  id          text primary key,
  veri        jsonb not null,
  guncelleme  timestamptz not null default now()
);

alter table public.sd_bilgi    enable row level security;
alter table public.sd_firmalar enable row level security;
alter table public.sd_isler    enable row level security;
alter table public.sd_olcumler enable row level security;
alter table public.sd_dersler  enable row level security;

-- Supabase yeni tabloda üç role de bütün yetkileri kendiliğinden verir;
-- servis rolünün silme yetkisi de bu yüzden önce geri alınır.
revoke all on public.sd_bilgi, public.sd_firmalar, public.sd_isler,
  public.sd_olcumler, public.sd_dersler from anon, authenticated, service_role;
-- Silme yetkisi bilerek yok: işe yaramayan iş de kayıtta kalır.
grant select, insert, update on public.sd_bilgi, public.sd_firmalar,
  public.sd_isler, public.sd_olcumler, public.sd_dersler to service_role;
