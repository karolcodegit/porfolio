import React from "react";
import Layout from "../components/layout";
import Title from "../components/Title/Title";
import Form from "../components/Form/Form";
import Seo from "../components/seo";

const Kontakt = () => {
  return (
    <Layout>
      <div className="max-auto py-20">
        <div className="w-full  mb-10">
          <Title>Kontakt</Title>
        </div>
        <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-6">
          <div className="flex flex-col space-y-2 mt-10 lg:ml-12 max-w-lg">
            <h3 className="font-normal text-3xl">Formularz kontaktowy</h3>
            <p className="py-3 font-light">
              Jeśli masz jakiekolwiek pytania, sugestie lub chciałbyś nawiązać
              współpracę, skontaktuj się ze mną za pomocą poniższego formularza.
              Cenię Twoją opinię i odpowiem na Twoją wiadomość tak szybko, jak
              to możliwe. Dziękuję za zainteresowanie moim portfolio.
            </p>
            <div className="flex flex-col gap-3 lg:pl-5 pt-8">
              <span className="text-gray-900 text-lg max-xl:text-base max-md:text-sm flex gap-3 items-center font-normal">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  class="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                  />
                </svg>
                <a href="mailto:pomoc@karolznojkiewicz.pl">pomoc@karolznojkiewicz.pl</a>
              </span>
              <span className="text-gray-900 text-lg max-xl:text-base max-md:text-sm flex items-center gap-2 font-normal">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  class="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                  />
                </svg>
                <a href="tel:534814344">+48 534 814 344</a>
              </span>
            </div>
          </div>
          <div>
            <Form />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Kontakt;


export const Head = () => <Seo title="Kontakt" />