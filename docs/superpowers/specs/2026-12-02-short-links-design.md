# Kısa linkler

Küçük değişiklik. Kapsam, “hepsini ve CV’yi ekle” talimatıyla genişledi.

## Niyet

`mahiruslu.com/marifet` açılınca tarayıcı `https://marifet.mahiruslu.com/get` adresine gider. Aynı kalıp, kendi ürünlerinin indirme veya giriş sayfaları için elle tutulan bir listedir.

## Hedefler

- Kalıcı yönlendirme (308). Adres çubuğu hedefte kalır.
- Kayıtlar: `marifet`, `nimbo`, `bulgu` kendi `/get` sayfalarına; `cv` sitedeki İngilizce PDF’e.
- Yeni kayıt bir satır ve bir deploy.

## Hedef değil

- Herkese açık link üretme, veritabanı, yönetim ekranı.
- `mhrsl.com` veya ikinci bir host.
- Kısa linki sitemap’e koymak.
- Portfolyo yazısı `/projects/marifet` adresinde kalır.

## Olmaması gereken

- Listede olmayan bir yolun, bugünkü 404 yerine başka bir yere gitmesi.
- Hedefin istekten, sorgu parametresinden veya dışarıdan gelmesi. Hedef yalnız listededir.

## Kısıtlar

- Site `www.mahiruslu.com`. Kök alan adı zaten oraya yönleniyor; yolun korunması mevcut alan adı ayarına bırakılır, bu iş ikinci bir host yönlendirmesi eklemez.
- İçerik repodaki dosyalardadır. Veritabanı yok.
- Üst seviye yollar dolu: `projects`, `timeline`, `blog`, `contact`. Kısa ad bunlarla çakışamaz.
- `typedRoutes` açık. Kökte dinamik bir segment bütün bilinmeyen adresleri yutar ve 404 davranışını değiştirir.

## Yaklaşımlar

1. **Bu sitede elle liste.** Seçilen. Yeni alan adı yok. `mahiruslu.com/marifet` portfolyonun yanında durur.
2. **`mhrsl.com`.** Daha kısa, portfolyo yollarıyla karışmaz. Alan adı, DNS ve ikinci host gerekir. Seçilmedi.
3. **Kökte `[code]` sayfası.** Her bilinmeyen adresi uygulamanın içine alır, 404 ve `typedRoutes` ile çatışır. Uygulama biçimi olarak da seçilmedi.

Uygulama biçimi (builder kararı): `src/data/links.ts` listesi `next.config.ts` içindeki `redirects` ile okunur. Yönlendirme sayfa çizilmeden olur. Bilinmeyen yollar bugünkü 404’te kalır.

## Kararlaştırılanlar

- Host: bu site, `mahiruslu.com`.
- Liste repoda, deploy ile yayınlanır.
- Hedefler: Marifet, Nimbo ve Bulgu `/get` sayfaları. Kadraj ve müşteri işlerinde böyle bir sayfa yok.
- CV: `public/Mahir-Uslu-CV.pdf` (İngilizce, 28 Kasım 2026). Türkçe dosya kısa link değil.

## Builder’a kalan

- Kayıt şekli: `slug`, `destination` (`https` mutlak adres veya site içi yol).
- Çakışma ve `https` kontrolü `src/data/links.test.ts` içinde.
- Sitemap’e eklenmez.
