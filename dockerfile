FROM webdevops/php-apache:8.5

RUN apt-get update -y && apt-get install -y default-mysql-client && rm -rf /var/lib/apt/lists/*

WORKDIR /app
ADD . .
RUN composer install --no-interaction
RUN mkdir -p storage/logs storage/framework/sessions storage/framework/views
RUN chmod -R 777 storage bootstrap/cache
RUN a2enmod rewrite
