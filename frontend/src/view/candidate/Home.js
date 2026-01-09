import axios from "axios";
import { useEffect, useState } from "react";
import {
  BsCaretLeft,
  BsCaretRight,
  BsCurrencyDollar,
  BsGeoAlt,
} from "react-icons/bs";
import { Link } from "react-router-dom";

function Home() {
  const poster = process.env.PUBLIC_URL + "/image/poster4.jpg";

  const [hotJobs, setHotJobs] = useState([]);
  const [hotCompanies, setHotCompanies] = useState([]);
  const [page, setPage] = useState({ links: [] });
  const [curPage, setCurPage] = useState(1);

  const isProd = process.env.NODE_ENV === "production";

  // ===== MOCK DATA =====
  const mockJobs = [
    {
      id: 1,
      jname: "Frontend Developer (React)",
      min_salary: 15,
      max_salary: 25,
      employer: {
        id: 1,
        name: "Tech Corp",
        logo: "https://via.placeholder.com/90",
      },
      locations: [{ id: 1, name: "Hà Nội" }],
    },
    {
      id: 2,
      jname: "Backend Developer (PHP)",
      min_salary: null,
      max_salary: null,
      employer: {
        id: 2,
        name: "Startup VN",
        logo: "https://via.placeholder.com/90",
      },
      locations: [{ id: 2, name: "TP.HCM" }],
    },
  ];

  const mockCompanies = [
    {
      id: 1,
      name: "Tech Corp",
      logo: "https://via.placeholder.com/90",
      job_num: 5,
    },
    {
      id: 2,
      name: "Startup VN",
      logo: "https://via.placeholder.com/90",
      job_num: 3,
    },
  ];

  const getHotJobs = async (apiURL) => {
    if (isProd) {
      setHotJobs(mockJobs);
      setPage({ links: [] });
      setCurPage(1);
      return;
    }

    await axios
      .get(apiURL)
      .then((res) => {
        setHotJobs(res.data.data);
        delete res.data.data;
        setPage(res.data);
        setCurPage(res.data.current_page);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const getHotCompanies = async () => {
    if (isProd) {
      setHotCompanies(mockCompanies);
      return;
    }

    await axios
      .get("http://127.0.0.1:8000/api/companies/getHotList")
      .then((res) => {
        setHotCompanies(res.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    getHotJobs("http://127.0.0.1:8000/api/jobs/getHotList");
    getHotCompanies();
  }, []);

  return (
    <>
      <div>
        <img className="w-100" src={poster} alt="poster" />
      </div>

      <div className="mt-5 mx-4 pb-3 bg-white">
        <h4 className="pt-3 ps-4">Việc làm nổi bật</h4>
        <hr />
        <div className="row">
          {hotJobs.map((job) => (
            <div
              key={"job" + job.id}
              className="col-md-5 my-2 d-flex border-bottom"
              style={{ marginLeft: "85px" }}
            >
              <Link
                to={`/companies/${job.employer.id}`}
                className="border ms-1 mb-3 d-flex justify-content-center"
                style={{ width: "110px", height: "110px" }}
              >
                <img
                  className="align-self-center"
                  style={{ maxHeight: "90px", maxWidth: "90px" }}
                  src={job.employer.logo}
                  alt="logo"
                />
              </Link>

              <div className="ms-4">
                <Link
                  to={`/jobs/${job.id}`}
                  className="fw-bold nav-link"
                >
                  {job.jname}
                </Link>
                <div className="text-secondary">{job.employer.name}</div>

                <div className="d-flex align-items-center">
                  <BsCurrencyDollar />
                  {job.min_salary
                    ? `${job.min_salary} - ${job.max_salary} triệu VND`
                    : "Theo thỏa thuận"}
                </div>

                <div className="d-flex align-items-center">
                  <BsGeoAlt />
                  &nbsp;
                  {job.locations.map((loc, i) => (
                    <span key={loc.id}>
                      {loc.name}
                      {i !== job.locations.length - 1 && ", "}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 mx-4 bg-white">
        <h4 className="pt-3 ps-4">Top công ty nổi bật</h4>
        <hr />
        <div className="row ms-4 pb-4">
          {hotCompanies.map((company) => (
            <div
              key={company.id}
              className="col-md-2 border rounded me-5 text-center"
            >
              <img
                src={company.logo}
                alt="company"
                style={{ maxWidth: "90px", marginTop: "10px" }}
              />
              <div className="fw-bold mt-2">{company.name}</div>
              <span className="border rounded px-1">
                {company.job_num} việc làm
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;
