import PageHeader from '../components/ui/PageHeader';
import Accordion from '../components/ui/Accordion';
import Button from '../components/ui/Button';
import { FAQS } from '../data/faqs';
import { ROUTES } from '../constants/routes';

export default function FAQ() {
  return (
    <>
      <PageHeader eyebrow="HELP" title="Frequently asked questions" description="Answers about accounts, profiles, privacy and matching." />
      <div className="section page-shell max-w-3xl">
        <Accordion items={FAQS} />
        <div className="mt-12 bg-secondary/60 p-8 text-center"><h2 className="text-3xl">Still have a question?</h2><Button to={ROUTES.contact} className="mt-4">Contact us</Button></div>
      </div>
    </>
  );
}
