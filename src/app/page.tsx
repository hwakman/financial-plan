import AnnualReinvest from "@/components/from/annual-reinvest-form";
import AnnualYieldForm from "@/components/from/annual-yield-form";
import CompoundInterestForm from "@/components/from/compound-interest-form";
import DcaInterestFrom from "@/components/from/dca-interest-form";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function Home() {
  const tabClass = "w-full flex flex-col items-center bg-white rounded-md shadow-md";

  return (
    <div className="flex flex-col items-center min-h-[100dvh] py-[3rem] bg-slate-200 p-[1rem]">
      <span className="font-bold text-[26px] underline">Financial Plan</span>
      <Tabs defaultValue="dca" className="w-full max-w-[1024px] flex flex-col items-center gap-[1rem] mt-[1rem]">
        <TabsList className="w-full shadow-sm">
          <TabsTrigger value="dca">DCA</TabsTrigger>
          <TabsTrigger value="compond">ดอกเบี้ยทบต้น</TabsTrigger>
          <TabsTrigger value="yield">ปันผล</TabsTrigger>
          <TabsTrigger value="reinvest">ปันผลทบต้น</TabsTrigger>
        </TabsList>

        <TabsContent value="dca" className={tabClass}>
            <DcaInterestFrom />
        </TabsContent>

        <TabsContent value="compond" className={tabClass}>
          <CompoundInterestForm />
        </TabsContent>

        <TabsContent value="yield" className={tabClass}>
          <AnnualYieldForm />
        </TabsContent>

        <TabsContent value="reinvest" className={tabClass}>
          <AnnualReinvest />
        </TabsContent>
      </Tabs>
    </div>
  )
}