import {
  Dialog,
  DialogClose,
  DialogOverlay,
  DialogPortal,
  DialogTrigger,
} from "@/components/ui/dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";

type Language = 'ru' | 'en' | 'sv';

const QR_CODE_IMAGE_PATH = "/lovable-uploads/qr-code-irina-zay-art.jpg";

const translations = {
  ru: {
    title: "QR-код сайта irina-zay.art",
    open: "Открыть QR-код на весь экран",
    close: "Закрыть QR-код"
  },
  en: {
    title: "QR code for irina-zay.art",
    open: "Open the QR code in full screen",
    close: "Close the QR code"
  },
  sv: {
    title: "QR-kod till irina-zay.art",
    open: "Öppna QR-koden i helskärm",
    close: "Stäng QR-koden"
  }
};

interface ExpandableQrCodeProps {
  currentLang: Language;
}

/**
 * QR code thumbnail that fills the screen when clicked, so that a visitor can
 * scan it from another phone. A click anywhere, or Escape, closes it.
 */
export const ExpandableQrCode = ({ currentLang }: ExpandableQrCodeProps) => {
  const labels = translations[currentLang];

  return (
    <Dialog>
      <DialogTrigger
        aria-label={labels.open}
        className="shrink-0 cursor-zoom-in rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <img
          src={QR_CODE_IMAGE_PATH}
          alt={labels.title}
          className="h-16 w-16 sm:h-20 sm:w-20 object-contain rounded"
        />
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay className="bg-white" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-50 focus:outline-none"
        >
          <DialogPrimitive.Title className="sr-only">{labels.title}</DialogPrimitive.Title>
          <DialogClose
            aria-label={labels.close}
            className="flex h-full w-full cursor-zoom-out items-center justify-center focus:outline-none"
          >
            {/* Pixelated scaling keeps the edges of the QR modules sharp */}
            <img
              src={QR_CODE_IMAGE_PATH}
              alt={labels.title}
              className="h-full w-full object-contain [image-rendering:pixelated]"
            />
          </DialogClose>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
};
