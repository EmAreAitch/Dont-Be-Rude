# frozen_string_literal: true

class ScenariosController < ApplicationController
  def index
    render inertia: 'Scenarios/Index', props: {
      scenarios: scenarios_data
    }
  end

  private

  def scenarios_data
    # Idiomatic Rails: Use Active Record's as_json with options for selective serialization
    Scenario.includes(:personas).all.as_json(
      only: [:id, :title, :description, :metadata],
      include: { 
        personas: { 
          only: [:id, :name, :profile] 
        } 
      }
    )
  end
end
