Rails.application.routes.draw do
  scope :api do
    resources :lines, only: :index
  end
end
