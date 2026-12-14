import { SITE } from "@/lib/program";
import { Container } from "@/components/ui";

export default function SiteFooter() {
  return (
    <footer className="mt-24 bg-ink text-white">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="text-xl font-extrabold tracking-tight">SAS-Boost Dinləti Proqramı</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
              Nöroplastisitə tədqiqatlarına əsaslanan, dinləmə yolu ilə beyin stimullaşdırması və
              sensory-inteqrasiya dəstəyi proqramı. Bütün seanslar psixoloq, defektoloq və uşaq
              inkişafı mütəxəssislərinin nəzarəti ilə keçir.
            </p>
            <p className="mt-5 text-sm font-semibold text-amber-soft">{SITE.hours}</p>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold tracking-[0.2em] text-white/50 uppercase">Menyu</p>
            <ul className="space-y-2.5 text-sm">
              {[
                ["/proqram", "Proqram haqqında"],
                ["/qiymetlendirme", "Pulsuz qiymətləndirmə"],
                ["/neticeler", "Nəticələr"],
                ["/reyler", "Ailə rəyləri"],
                ["/muraciet", "Müraciət"],
                ["/portal", "Valideyn portalı"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="text-white/75 transition hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold tracking-[0.2em] text-white/50 uppercase">Əlaqə</p>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a href={SITE.phoneHref} className="font-semibold text-white">
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={SITE.mobileHref}>{SITE.mobile}</a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li className="leading-relaxed">{SITE.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-xs leading-relaxed text-white/55">
            <strong className="text-white/80">İmtina:</strong> SAS-Boost tibbi məsləhət vermir. Saytda
            yer alan bütün məzmun ümumi məlumat xarakteri daşıyır və peşəkar tibbi məsləhət,
            diaqnoz və ya müalicənin əvəzini tutmur. Hər hansı tibbi narahatlıq üçün həmişə həkimə
            müraciət edin.
          </p>
          <p className="mt-4 text-xs text-white/45">
            © {new Date().getFullYear()} SAS-Boost. Bütün hüquqlar qorunur. ·{" "}
            <a href="/portal" className="underline">
              İştirakçı girişi
            </a>{" "}
            ·{" "}
            <a href="/admin" className="underline">
              Admin
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
