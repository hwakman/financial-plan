export function moneyFormat(num?: number) {
    if (!num) return;
    return Intl.NumberFormat().format(Number(num.toFixed(2)));
}