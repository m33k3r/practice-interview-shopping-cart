Rails.application.routes.draw do
  scope :api do
    resources :lines, only: [:index] do
      patch :adjust, on: :member
    end

  end
end
