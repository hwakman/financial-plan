"use client"

import { useState, FormEvent, ChangeEvent } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { moneyFormat } from "@/lib/format";
import { Separator } from "../ui/separator";
import { Calculator } from "lucide-react";

interface Result {
    a: number;
    p: number;
}
export default function AnnualReinvest() {
    const [result, setResult] = useState<undefined | Result>(undefined);
    const [formData, setFromData] = useState({
        p: 1000000,
        r: 7,
        y: 1,
        tax: 10
    });

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const f = formData;
        const r_percent = f.r / 100;
        const tax_percent = f.tax / 100;
        const r_net = r_percent * (1 - tax_percent);
        const a = f.p * Math.pow((r_net + 1), f.y);
        setResult({ a, p: a - f.p });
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
                    <label htmlFor="t">ภาษีหัก ณ ที่จ่าย</label>
                    <Input step="0.01" type="number" id="tax" name="tax" value={formData.tax} onChange={onChange} />
                </div>
                <div>
                    <label htmlFor="y">จำนวนปี</label>
                    <Input step="0.01" type="number" id="y" name="y" value={formData.y} onChange={onChange} />
                </div>
                <div className="flex justify-center mt-[1rem]">
                    <Button type="submit" className="w-full max-w-[320px] cursor-pointer">
                        <Calculator />
                        <span>คำนวน</span>
                    </Button>
                </div>
            </form>
        </>
    )
}