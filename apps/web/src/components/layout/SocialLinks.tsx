import React from 'react';
import { Facebook, Ghost, Instagram, Linkedin, X, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const socialLinks = [
  {
    label: 'إنستغرام',
    href: 'https://www.instagram.com/khotta.dtajer?avpt=MWRhOTEwM3p4cnRkbQ==',
    icon: Instagram,
  },
  {
    label: 'فيسبوك',
    href: 'https://www.facebook.com/share/18FNXujFNX/?mibextid=wwXIfr',
    icon: Facebook,
  },
  {
    label: 'لينكدإن',
    href: 'https://www.linkedin.com/company/khotta/',
    icon: Linkedin,
  },
  {
    label: 'إكس',
    href: 'https://x.com/khotta_dtajer?s=21',
    icon: X,
  },
  {
    label: 'يوتيوب',
    href: 'https://youtube.com/@khotta.dtajer?si=qgTA5TOZnbGidAyy',
    icon: Youtube,
  },
  {
    label: 'سناب شات',
    href: 'https://www.snapchat.com/add/khotta.dtajer',
    icon: Ghost,
  },
];

export const SocialLinks: React.FC = () => (
  <nav aria-label="حسابات خطة على منصات التواصل الاجتماعي" className="space-y-2.5">
    <p className="text-foreground text-xs sm:text-sm font-black">تابع خطة</p>
    <div className="flex flex-wrap gap-2" dir="rtl">
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <Button
          key={label}
          asChild
          variant="ghost"
          size="sm"
          className="h-9 rounded-xl bg-background/80 px-2.5 text-muted-foreground shadow-2xs hover:bg-background hover:text-primary"
        >
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`تابع خطة على ${label}`}
            title={label}
          >
            <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
            <span className="text-[11px] font-bold leading-none">{label}</span>
          </a>
        </Button>
      ))}
    </div>
  </nav>
);
