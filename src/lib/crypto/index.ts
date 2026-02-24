import CryptoJS from "crypto-js";

const SECRET = process.env.NEXT_PUBLIC_CRYPTO_SECRET_PASS as string;

export function encrypt(value: string): string {
  return CryptoJS.AES.encrypt(JSON.stringify(value), SECRET).toString();
}

export function decrypt(ciphertext: string): string {
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET);
    return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
  } catch {
    return ciphertext;
  }
}
