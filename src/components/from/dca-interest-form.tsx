"use client"

import { moneyFormat } from "@/lib/format";
import { ChangeEvent, FormEvent, useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Separator } from "../ui/separator";
import { CalculatorIcon } from "lucide-react";

interface Result {
    i: number;
    a: number;
    p: number;
    pm: number
}
export default function DcaInterestFrom() {
    const [result, setResult] = useState<Result | undefined>(undefined);
    const [formData, setFromData] = useState({ p: 1000, r: 5, n: 12, t: 10 });

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const f = formData;
        const r_percent = f.r/100;
        const r_annual = r_percent/f.n;
        const months = f.n*f.t;
        const vol = f.p * ((Math.pow((r_annual + 1),months)-1)/r_annual);
        const p = vol - (f.p * months);

        setResult({ i: f.p * months, a: vol, p, pm: p/months });
    }

    const onChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFromData({...formData, [name]: value });
    }

    return (
        <>
            <div className={`${result ? "flex" : "hidden"} flex-col gap-[1rem] w-full max-w-[600px] px-[1rem] py-[2rem]`}>
                <div className="flex justify-between">
                    <span className="font-bold">จำนวนเงินต้น</span>
                    <span>{moneyFormat(result?.i)}</span>
                </div>

                <div className="flex justify-between">
                    <span className="font-bold">จำนวนเงินรวม</span>
                    <span>{moneyFormat(result?.a)}</span>
                </div>

                <div className="flex justify-between">
                    <span className="font-bold">กำไร</span>
                    <span>{moneyFormat(result?.p)}</span>
                </div>

                <div className="flex justify-between">
                    <span className="font-bold">กำไร (ต่อเดือน)</span>
                    <span>{moneyFormat(result?.pm)}</span>
                </div>
            </div>

            <Separator className={`${result ? "flex" : "hidden"}`} />

            <form className="flex flex-col gap-[1rem] w-full max-w-[600px] px-[1rem] py-[2rem]" onSubmit={onSubmit}>
                <div>
                    <label htmlFor="p">เงินลงทุนต่อเดือน</label>
                    <Input step="0.01" type="number" id="p" name="p" value={formData.p} onChange={onChange} />
                </div>
                <div>
                    <label htmlFor="r">ดอกเบี้ย</label>
                    <Input step="0.01" type="number" id="r" name="r" value={formData.r} onChange={onChange} />
                </div>
                <div>
                    <label htmlFor="t">จำนวนปี</label>
                    <Input step="0.01" type="number" id="t" name="t" value={formData.t} onChange={onChange} />
                </div>
                <div className="flex justify-center mt-[1rem]">
                    <Button type="submit" className="w-full max-w-[320px] cursor-pointer">
                        <CalculatorIcon />
                        <span>คำนวน</span>
                    </Button>
                </div>
            </form>
        </>
    )
}