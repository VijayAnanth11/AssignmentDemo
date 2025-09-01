import PageMeta from "../../components/common/PageMeta";
import ContentLeft from "../../components/ecommerce/ContentLeft";
import ContentMidle from "../../components/ecommerce/ContentMidle";
import ContentRight from "../../components/ecommerce/ContentRight";

export default function Home() {
  return (
    <>
      <PageMeta
        title="Demo Dashboard | React.js"
        description="Assignment"
      />
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 xl:col-span-4">
          <ContentLeft />
        </div>

        <div className="col-span-12 xl:col-span-4">
          <ContentMidle />
        </div>

        <div className="col-span-12 xl:col-span-4">
          <ContentRight />
        </div>
      </div>
    </>
  );
}
