"use client"

import { ChangeEvent, FormEvent, useState } from "react"
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { moneyFormat } from "@/lib/format";
import { Separator } from "../ui/separator";
import { CalculatorIcon } from "lucide-react";

interface Result {
    dividend: number;
    dividend_after_tax: number;
    dividend_per_time: number;
    dividend_per_months: number;
}
export default function AnnualYieldForm() {
    const [result, setResult] = useState<undefined | Result>(undefined);
    const [formData, setFromData] = useState({
        p: 1000000,
        r: 7,
        m: 1,
        tax: 10
    });

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const f = formData;
        const r_percent = (f.r/100);
        const tax_percent = (f.tax/100);
        const dividend = f.p * r_percent;
        const dividend_after_tax = dividend * (1-tax_percent);
        const dividend_per_time = dividend_after_tax / f.m;
        const dividend_per_months = dividend_after_tax / 12;

        setResult({
            dividend,
            dividend_after_tax,
            dividend_per_time,
            dividend_per_months
        })
    }

    const onChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFromData({...formData, [name]: value });
    }

    return (
        <>
            <div className={`${result ? "flex" : "hidden"} flex-col gap-[1rem] w-full max-w-[600px] px-[1rem] py-[2rem]`}>
                <div className="flex justify-between">
                    <span className="font-bold">จำนวนปันผลก่อนหักภาษี</span>
                    <span>{moneyFormat(result?.dividend)}</span>
                </div>

                <div className="flex justify-between">
                    <span className="font-bold">จำนวนปันผลหลังหักภาษี</span>
                    <span>{moneyFormat(result?.dividend_after_tax)}</span>
                </div>

                <div className="flex justify-between">
                    <span className="font-bold">ปันผลต่อรอบ (เฉลี่ย)</span>
                    <span>{moneyFormat(result?.dividend_per_time)}</span>
                </div>

                <div className="flex justify-between">
                    <span className="font-bold">ปันผลต่อเดือน (เฉลี่ย)</span>
                    <span>{moneyFormat(result?.dividend_per_months)}</span>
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
                    <label htmlFor="t">จำนวนครั้งต่อปี</label>
                    <Input step="0.01" type="number" id="m" name="m" value={formData.m} onChange={onChange} />
                </div>
                <div>
                    <label htmlFor="t">ภาษีหัก ณ ที่จ่าย</label>
                    <Input step="0.01" type="number" id="tax" name="tax" value={formData.tax} onChange={onChange} />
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