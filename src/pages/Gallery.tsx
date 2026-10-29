import FacebookFeed from "@/components/FacebookFeed";

export default function Gallery() {
  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="border-b bg-card py-10 text-center">
        <h1 className="font-serif text-3xl font-bold text-foreground md:text-4xl">Club Gallery</h1>
        <p dir="rtl" className="mt-2 text-muted-foreground">معرض صور النادي — يتحدث تلقائياً من صفحتنا على فيسبوك</p>
      </header>
      <FacebookFeed title="Photos & activities" titleAr="صور وأنشطة النادي" height={900} compact />
    </div>
  );
}
