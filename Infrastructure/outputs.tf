output "product_service_repository_url" {
  value = aws_ecr_repository.product_service.repository_url
}

output "order_service_repository_url" {
  value = aws_ecr_repository.order_service.repository_url
}

output "api_service_repository_url" {
  value = aws_ecr_repository.api_service.repository_url
}

output "user_service_repository_url" {
  value = aws_ecr_repository.user_service.repository_url
}

output "alb_dns_name" {
  value = aws_alb.main.dns_name
}