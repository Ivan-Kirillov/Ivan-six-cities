import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { AppRoute } from '../const/const';

function NotFoundScreen(): JSX.Element {
  return (
    <>
      <Helmet>
        <title>Шесть городов. Страница не найдена</title>
      </Helmet>
      <h1>
        404.
        <br />
        <small>Page not found</small>
      </h1>
      <Link to={AppRoute.Root}>Go to main page</Link>
    </>
  );
}

export default NotFoundScreen;
