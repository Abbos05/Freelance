import { Link } from '@inertiajs/react';
import '../../../css/service/service.css';
import ServiceItem from './ServiceItem';

export default function ServiceList({ services, auth }) {
  console.log('Данные услуг:', services);
  console.log(auth);

  return (
    <div className="project__blockall">
      {services.length > 0 ? (
        services.map((service, index) => (
          <ServiceItem key={service.id || index} item={service} isOrder={false} auth={auth} />
        ))
      ) : (
        <div className="no-services">
          <p>Услуги не найдены</p>

        </div>
      )}
    </div>
  );
}