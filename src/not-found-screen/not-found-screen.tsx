import {Helmet} from 'react-helmet-async';
import {Fragment} from 'react';
import {Link} from 'react-router-dom';

function NotFoundScreen(): JSX.Element {
  return (
    <Fragment>
      <Helmet>
        <title>Шесть городов. Страница не найдена</title>
      </Helmet>
      <h1>
        404.
        <br />
        <small>Page not found</small>
      </h1>
      <Link to="/">Go to main page</Link>
    </Fragment>
  );
}

export default NotFoundScreen;
