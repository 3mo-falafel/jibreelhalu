import Link from "next/link";
import { useTranslations } from "next-intl";

import FacebookLogo from "../../public/icons/FacebookLogo";
import InstagramLogo from "../../public/icons/InstagramLogo";
import Button from "../Buttons/Button";
import Input from "../Input/Input";
import styles from "./Footer.module.css";

export default function Footer() {
  const t = useTranslations("Navigation");

  return (
    <>
      <div className={styles.footerContainer}>
        <div className={`app-max-width app-x-padding ${styles.footerContents}`}>
          <div>
            <h3 className={styles.footerHead}>{t("company")}</h3>
            <div className={styles.column}>
              <a href="example">{t("about_us")}</a>
              <a href="example">{t("contact_us")}</a>
              <a href="example">{t("store_location")}</a>
              <a href="example">{t("careers")}</a>
            </div>
          </div>
          <div>
            <h3 className={styles.footerHead}>Developer Contact</h3>
            <div className={styles.column}>
              <span><strong>Jibreel Bornat</strong></span>
              <a href="mailto:jibreelebornat@gmail.com">jibreelebornat@gmail.com</a>
              <a href="https://facebook.com/jibreel.e.bornat" target="_blank" rel="noopener noreferrer">Facebook: jibreel.e.bornat</a>
              <a href="https://wa.me/972599765211" target="_blank" rel="noopener noreferrer">WhatsApp: +972-599-765-211</a>
            </div>
          </div>
          <div>
            <h3 className={styles.footerHead}>{t("help")}</h3>
            <div className={styles.column}>
              <a href="example">{t("order_tracking")}</a>
              <a href="example">{t("faqs")}</a>
              <a href="example">{t("privacy_policy")}</a>
              <a href="example">{t("terms_conditions")}</a>
            </div>
          </div>
          <div>
            <h3 className={styles.footerHead}>{t("store")}</h3>
            <div className={styles.column}>
              <Link href={`/product-category/women`}>
                <a>{t("women")}</a>
              </Link>
              <Link href={`/product-category/men`}>
                <a>{t("men")}</a>
              </Link>
              <Link href={`/product-category/bags`}>
                <a>{t("bags")}</a>
              </Link>
            </div>
          </div>
          <div>
            <h3 className={styles.footerHead}>Website Showcase</h3>
            <div className={styles.column}>
              <span>This website was created by</span>
              <span><strong>Jibreel Bornat</strong></span>
              <span>Professional Web Developer</span>
              <span>Contact for custom websites</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center pb-16">
        <h4 className="text-3xl mb-4">Get Your Custom Website</h4>
        <span className="px-6 text-center">Contact Jibreel Bornat for professional e-commerce websites at affordable prices!</span>
        <div className="mt-5 px-6 flex w-full sm:w-auto flex-col sm:flex-row">
          <Input
            label="Your Email for Quote"
            name="email"
            type="email"
            extraClass=" w-full sm:w-auto"
          />{" "}
          <Button
            size="lg"
            value="Get Quote"
            extraClass="ml-0 mt-4 sm:mt-0 tracking-widest sm:tracking-normal sm:mt-0 sm:ml-4 w-auto w-full sm:w-auto"
          />
        </div>
      </div>
      <div className={styles.bottomFooter}>
        <div className="app-max-width app-x-padding w-full flex justify-between">
          <span className="">@2025 Jibreel Bornat Portfolio. All rights reserved.</span>
          <span className="flex items-center">
            <span className="hidden sm:block">
              Contact Developer:
            </span>{" "}
            <a
              href="https://facebook.com/jibreel.e.bornat"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Page for Jibreel Bornat"
            >
              <FacebookLogo />
            </a>
            <a
              href="https://wa.me/972599765211"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Contact for Jibreel Bornat"
            >
              <InstagramLogo />
            </a>
          </span>
        </div>
      </div>
    </>
  );
}
