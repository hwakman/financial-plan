"use client"

import { ChangeEvent, FormEvent, useState } from "react"
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { moneyFormat } from "@/lib/format";
import { Separator } from "../ui/separator";
import { CalculatorIcon } from "lucide-react";

interface Result {
    a: number;
    p: number;
    pm: number
}
export default function CompoundInterestForm() {
    const [result, setResult] = useState<Result | undefined>(undefined);
    const [formData, setFromData] = useState({ p: 1000, r: 5, n: 12, t: 10 });

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const a = formData.p * Math.pow(1 + ((formData.r/100)/formData.n), formData.n * formData.t);
        setResult({ a, p: a - formData.p, pm: (a - formData.p) / (formData.n * formData.t) });
    }

    const onChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFromData({...formData, [name]: value });
    }

    return (
        <>
            <div className={`${result ? "flex" : "hidden"} flex-col gap-[1rem] w-full max-w-[600px] px-[1rem] py-[2rem]`}>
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
                    <label htmlFor="p">เงินต้น</label>
                    <Input step="0.01" type="number" id="p" name="p" value={formData.p} onChange={onChange} />
                </div>
                <div>
                    <label htmlFor="r">ดอกเบี้ย</label>
                    <Input step="0.01" type="number" id="r" name="r" value={formData.r} onChange={onChange} />
                </div>
                <div>
                    <label htmlFor="n">จำนวนครั้งที่ได้ทบต้น (ต่อปี)</label>
                    <Input step="0.01" type="number" id="n" name="n" value={formData.n} onChange={onChange} />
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